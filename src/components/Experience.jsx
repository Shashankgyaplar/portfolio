const jobs = [
    {
        role: 'Digital Transformation Intern',
        company: 'Pulse Pharmaceuticals Pvt. Ltd., Hyderabad',
        period: 'Nov 2026 — Present',
        points: [
            'Test the application, find functional and UI defects and report them for resolution.',
            'Redesigned and corrected the UI of an existing internal application.',
            'Present UI/UX recommendations to the Digital Transformation team.',
        ],
    },
    {
        role: 'Full Stack Developer Intern',
        company: 'AbstractStudio, Remote',
        period: 'Jan 2026 — Feb 2026',
        points: [
            'Designed interfaces for a Next.js landing page and a mobile app in Figma.',
            'Designed the backend architecture for core features and built Firebase authentication.',
        ],
    },
]

export default function Experience() {
    return (
        <section className="section" id="experience">
            <div className="container">
                <div className="section__header reveal">
                    <span className="section__tag">03</span>
                    <h2 className="section__title">Experience</h2>
                </div>
                <div className="experience__list">
                    {jobs.map((job) => (
                        <div className="education__card bento-item reveal" key={job.company}>
                            <div className="education__info">
                                <div className="education__top">
                                    <div>
                                        <h3 className="education__degree">{job.role}</h3>
                                        <p className="education__spec">{job.company}</p>
                                    </div>
                                    <span className="education__year">{job.period}</span>
                                </div>
                                <ul className="experience__points">
                                    {job.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
