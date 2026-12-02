import Window from './Window'

const tones = ['pink', 'yellow', 'mint']

export default function ProjectCard({ image, title, file, description, tone = 0, onViewDetails }) {
  return (
    <article className="project">
      <Window title={file} tone={tones[tone % tones.length]}>
        {image ? (
          <img src={image} alt={`Screenshot of ${title}`} loading="lazy" />
        ) : (
          <div className="project-empty">Screenshots Coming Soon</div>
        )}
        <div className="project-body">
          <h3>{title}</h3>
          <p>{description}</p>
          <button type="button" className="rt-btn" onClick={onViewDetails}>View Details</button>
        </div>
      </Window>
    </article>
  )
}