/** The technical detail under a plain-words description. Shown on every screen size. */
export default function TechNote({ children }) {
  if (!children) return null;
  return (
    <p className="tech-note">
      <span className="tech-note__label">Technical</span>
      <span className="tech-note__text">{children}</span>
    </p>
  );
}
