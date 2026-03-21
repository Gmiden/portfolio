export function createCertification(data) {
    return {
        title: data?.title ?? '',
        issuer: data?.issuer ?? '',
        date: data?.date ?? '',
        status: data?.status ?? 'planned',
        credentialUrl: data?.credentialUrl ?? '#',
        tech: Array.isArray(data?.tech) ? data.tech : [],
    }
}