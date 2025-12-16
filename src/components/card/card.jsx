import "./card.css";

export default function Card({
  headline,
  subtitle,
  description,
  avatar,
  children,
}) {
  return (
    <div className="card">
      <div className="card-header">
        {avatar ? (
          <img src={avatar} alt={headline} className="card-avatar" />
        ) : (
          <div className="card-avatar card-avatar-placeholder" />
        )}

        <div className="card-text">
          <h2 className="card-headline">{headline}</h2>

          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
      </div>

      {description && <p className="card-description">{description}</p>}

      {children && <div className="card-extra">{children}</div>}
    </div>
  );
}
