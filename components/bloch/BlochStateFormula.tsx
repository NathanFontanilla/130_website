function MathFraction({ numerator, denominator }: { numerator: string; denominator: string }) {
  return (
    <span className="bloch-math-fraction" aria-label={`${numerator} over ${denominator}`}>
      <span className="bloch-math-fraction__num">{numerator}</span>
      <span className="bloch-math-fraction__denom">{denominator}</span>
    </span>
  );
}

export default function BlochStateFormula() {
  return (
    <span className="bloch-sphere__state-formula">
      |ψ⟩ = cos(<MathFraction numerator="θ" denominator="2" />)|0⟩ + e
      <sup>iφ</sup> sin(<MathFraction numerator="θ" denominator="2" />)|1⟩
    </span>
  );
}
