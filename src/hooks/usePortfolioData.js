import { useEffect, useState } from 'react'
import {
    getArticles,
    getCertifications,
    getExperiences,
    getProfile,
    getProjects,
} from '../components/services/portfolio.service.js'

export function usePortfolioData() {
    const [profile, setProfile] = useState(null)
    const [projects, setProjects] = useState([])
    const [experiences, setExperiences] = useState([])
    const [certifications, setCertifications] = useState([])
    const [articles, setArticles] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        let mounted = true

        async function load() {
            try {
                setLoading(true)
                setError(null)

                const [profileData, projectsData, experiencesData, certificationsData, articlesData] =
                    await Promise.all([
                        getProfile(),
                        getProjects(),
                        getExperiences(),
                        getCertifications(),
                        getArticles(),
                    ])

                if (!mounted) return

                setProfile(profileData)
                setProjects(projectsData)
                setExperiences(experiencesData)
                setCertifications(certificationsData)
                setArticles(articlesData)
            } catch (err) {
                if (mounted) {
                    setError(err)
                }
            } finally {
                if (mounted) {
                    setLoading(false)
                }
            }
        }

        load()

        return () => {
            mounted = false
        }
    }, [])

    return {
        profile,
        projects,
        experiences,
        certifications,
        articles,
        loading,
        error,
    }
}