/** The name in big type. Each letter stretches wider under the pointer, nudging its neighbours. */
export default function Name({ children, className = "" }: { children: string; className?: string }) {
  return (
    <h1 className={`display ${className}`}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {children.split(" ").map((word, i) => (
          <span key={word}>
            {i > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {[...word].map((letter, j) => (
                <span key={j} className="letter">
                  {letter}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </h1>
  );
}
