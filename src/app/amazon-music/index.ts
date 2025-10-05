import { BaseProvider, TRANSFER_STATE, UserLibrary } from "../types/sources";

interface AmazonTrack {
    id: string;
    title: string;
    artist: string;
    album: string;
    duration?: number;
    explicit: boolean;
}

interface AmazonPlaylist {
    id: string;
    name: string;
    description?: string;
    tracks?: AmazonTrack[];
}

interface ApiResponse {
    tracks?: AmazonTrack[];
    playlists?: AmazonPlaylist[];
    [key: string]: any;
}

export default class AmazonMusicAPI implements BaseProvider {
    private baseUrl: string;
    private accessToken: string;
    name: string = "Amazon Music";
    icon: string = "amazon_music_icon.png";

    constructor() {
        this.baseUrl = process.env.NEXT_PUBLIC_AMAZON_MUSIC_API_URL || "https://amazon-music-api.vercel.app";
        this.accessToken = process.env.NEXT_PUBLIC_AMAZON_MUSIC_TOKEN || "";
    }

    private async makeRequest(endpoint: string, options: RequestInit = {}): Promise<ApiResponse> {
        const url = `${this.baseUrl}${endpoint}`;
        
        try {
            const response = await fetch(url, {
                ...options,
                headers: {
                    'Authorization': `Bearer ${this.accessToken}`,
                    'Content-Type': 'application/json',
                    ...options.headers,
                },
            });

            if (response.status === 401 || response.status === 422) {
                throw new Error('Invalid or expired access token');
            }
            if (response.status === 429) {
                throw new Error('Rate limit exceeded');
            }
            if (response.status === 403) {
                throw new Error('Access forbidden - check token status');
            }
            if (!response.ok) {
                throw new Error(`API error: ${response.status} ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`Amazon Music API request failed:`, error);
            throw error;
        }
    }

    GetSongsFromLibrary = async (): Promise<AmazonTrack[]> => {
        try {
            const response = await this.makeRequest('/account');
            return response.library?.tracks || [];
        } catch {
            return [];
        }
    };

    GetSongsFromPlaylist = async (playlistId: string): Promise<AmazonTrack[]> => {
        if (playlistId === "library") {
            return this.GetSongsFromLibrary();
        }
        
        try {
            const response = await this.makeRequest(`/playlist?id=${playlistId}`);
            return response.tracks || [];
        } catch {
            return [];
        }
    };

    SearchForSong = async (songTitle: string, artist: string, albumTitle: string, explicit: boolean = true): Promise<string> => {
        try {
            const query = `${artist} ${songTitle}`.trim();
            const response = await this.makeRequest(`/search?query=${encodeURIComponent(query)}&type=track`);
            return response.tracks?.[0]?.id || "";
        } catch {
            return "";
        }
    };

    CreatePlaylist = async (playlistName: string, tracks: string[], description: string = ""): Promise<string> => {
        try {
            const response = await this.makeRequest('/playlist', {
                method: 'POST',
                body: JSON.stringify({
                    name: playlistName,
                    description,
                    tracks: tracks
                })
            });
            return response.id || "";
        } catch (error) {
            console.error('Failed to create playlist:', error);
            throw error;
        }
    };

    LogIn = async (): Promise<boolean> => {
        if (!this.accessToken) {
            console.warn('No Amazon Music access token provided');
            return false;
        }
        
        try {
            await this.makeRequest('/account');
            return true;
        } catch (error) {
            console.error('Amazon Music login failed:', error);
            return false;
        }
    };

    GetPlaylists = async (): Promise<(AmazonPlaylist | UserLibrary)[]> => {
        try {
            const response = await this.makeRequest('/search?query=&type=playlist');
            const playlists : AmazonPlaylist[] = response.playlists || [];
            
            return [
                { id: "library", name: "My Music", description: "Amazon Music Library" },
                ...playlists.map((p: any) => ({
                    id: p.id,
                    name: p.name || p.title,
                    description: p.description || ""
                }))
            ];
        } catch {
            return [{ id: "library", name: "My Music", description: "Amazon Music Library" }];
        }
    };

    GetPlaylistName = (playlist: AmazonPlaylist): string => {
        return playlist.name;
    };

    TransferPlaylistsToSpotify = async (
        destination: BaseProvider, 
        playlists: AmazonPlaylist[], 
        updateTransferState: (playlistName: string, state: TRANSFER_STATE) => void
    ): Promise<void> => {
        for (const playlist of playlists) {
            try {
                updateTransferState(playlist.name, "TRANSFERRING");
                
                const tracks : AmazonTrack[] = await this.GetSongsFromPlaylist(playlist.id);
                const spotifyTrackIds: string[] = [];

                for (const track of tracks) {
                    const songId = await destination.SearchForSong(track.title, track.artist, track.album, track.explicit);
                    if (songId) spotifyTrackIds.push(songId);
                }

                await destination.CreatePlaylist(playlist.name, spotifyTrackIds, playlist.description || "");
                updateTransferState(playlist.name, "COMPLETE");
            } catch (error) {
                console.error(`Failed to transfer playlist ${playlist.name}:`, error);
                updateTransferState(playlist.name, "FAILED");
            }
        }
    };

    TransferPlaylistsToAppleMusic = async (
        destination: BaseProvider,
        playlists: AmazonPlaylist[],
        updateTransferState: (playlistName: string, state: TRANSFER_STATE) => void,
    ): Promise<void> => {
        for (const playlist of playlists) {
            try {
                updateTransferState(playlist.name, "TRANSFERRING");

                const tracks : AmazonTrack[] = await this.GetSongsFromPlaylist(playlist.id);
                const appleMusicTrackIds: string[] = [];

                for (const track of tracks) {
                    const songId = await destination.SearchForSong(track.title, track.artist, track.album, track.explicit);
                    if (songId) appleMusicTrackIds.push(songId);
                }

                await destination.CreatePlaylist(playlist.name, appleMusicTrackIds, playlist.description || "");
                updateTransferState(playlist.name, "COMPLETE");
            } catch (error) {
                console.error(`Failed to transfer playlist ${playlist.name}:`, error);
                updateTransferState(playlist.name, "FAILED");
            }
        }
    };

    TransferPlaylistsToAmazonMusic = async (
        destination: BaseProvider,
        playlists: AmazonPlaylist[],
        updateTransferState: (playlistName: string, state: TRANSFER_STATE) => void
    ): Promise<void> => {
        throw new Error("Cannot transfer to Amazon Music from Amazon Music provider.");
    };
}