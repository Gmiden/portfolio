export function createExperience(data) {
    return {
        client: data?.client ?? '',
        logo: data?.logo ?? '',
        role: data?.role ?? '',
        mission: data?.mission ?? '',
        period: data?.period ?? '',
        type: data?.type ?? '',
        users: data?.users ?? '',
        domain: data?.domain ?? '',
        tech: Array.isArray(data?.tech) ? data.tech : [],
        achievements: Array.isArray(data?.achievements) ? data.achievements : [],
    }
}