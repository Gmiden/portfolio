export function createProfile(data) {
    return {
        fullName: data?.fullName ?? '',
        title: data?.title ?? '',
        stack: data?.stack ?? '',
        availability: data?.availability ?? '',
        description: data?.description ?? '',
        photo: data?.photo ?? '/profile.jpg',
        languages: Array.isArray(data?.languages) ? data.languages : [],
        hobbies: Array.isArray(data?.hobbies) ? data.hobbies : [],
        github: data?.github ?? '',
        linkedin: data?.linkedin ?? '',
        email: data?.email ?? '',
    }
}