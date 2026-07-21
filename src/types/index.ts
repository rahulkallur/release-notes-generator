export interface Commit {
    sha: string
    message: string
    author: string
    date: string
}

export interface ReleaseNotesQuery {
    owner: string
    repo: string
    authToken: string
    startDate: string
    endDate: string
}