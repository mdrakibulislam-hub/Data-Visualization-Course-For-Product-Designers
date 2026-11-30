import { Card } from "@astryxdesign/core/Card";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { useEffect, useRef, useState } from "react";

const colors = ["Terracotta", "Slate", "Teal"] as const;
const corners = ["Soft", "Rounded"] as const;

/** One shared decision updates every specimen; it never changes the app's theme. */
export function OverviewSystem({ isPreview = false }: { isPreview?: boolean }) {
  const [step, setStep] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const figure = useRef<HTMLElement>(null);
  const color = step % colors.length;
  const rounded = Math.floor(step / colors.length) % corners.length === 1;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", updateMotion);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .25 });
    if (figure.current) observer.observe(figure.current);
    const hoverArea = isPreview ? figure.current?.closest(".library-course-tile") : figure.current;
    const enter = (event: Event) => { if ((event as PointerEvent).pointerType === "mouse") setHovered(true); };
    const leave = () => setHovered(false);
    const focus = () => setFocused(true);
    const blur = (event: Event) => {
      if (!hoverArea?.contains((event as FocusEvent).relatedTarget as Node | null)) setFocused(false);
    };
    hoverArea?.addEventListener("pointerenter", enter);
    hoverArea?.addEventListener("pointerleave", leave);
    hoverArea?.addEventListener("focusin", focus);
    hoverArea?.addEventListener("focusout", blur);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updateMotion);
      hoverArea?.removeEventListener("pointerenter", enter);
      hoverArea?.removeEventListener("pointerleave", leave);
      hoverArea?.removeEventListener("focusin", focus);
      hoverArea?.removeEventListener("focusout", blur);
    };
  }, [isPreview]);

  useEffect(() => {
    if (hovered || focused || !inView || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setStep((previous) => (previous + 1) % 6);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [hovered, focused, inView, reducedMotion]);

  const content = <VStack as="figure" ref={figure} gap={0} className="system-overview-figure" data-color={color} data-rounded={rounded || undefined} aria-label="Shared styles across components">
    {!isPreview && <Text as="p" weight="semibold">One change. Every component.</Text>}
    <svg viewBox="0 8 480 270" className="system-overview-drawing" role="img" aria-label={`${colors[color]} shared accent with ${rounded ? "rounded" : "soft"} corners applied to a button, field, and selected option.`}>
      <g className="system-connectors" aria-hidden="true">
        <path d="M174 140H214V87H250 M214 140H250 M214 140V201H250" />
        <circle cx={214} cy={140} r={3} />
        {[87, 140, 201].map((y) => <circle key={y} cx={250} cy={y} r={3} />)}
      </g>
      <g aria-hidden="true">
        <rect x={48} y={76} width={126} height={128} rx={10} className="system-source-panel" />
        <rect x={89} y={90} width={44} height={44} rx={rounded ? 22 : 8} className="system-accent system-shape" />
        <text x={111} y={158} textAnchor="middle" className="system-token-title">Accent</text>
        <text x={111} y={180} textAnchor="middle" className="system-token-value">{colors[color]}</text>
        <rect x={264} y={68} width={168} height={38} rx={rounded ? 19 : 6} className="system-accent system-shape" />
        <path d="m285 87 4 4 8-9" className="system-button-mark" />
        <text x={313} y={92} className="system-button-label">Continue</text>
        <rect x={264} y={122} width={168} height={38} rx={rounded ? 19 : 6} className="system-field system-shape" />
        <text x={280} y={146} className="system-field-label">Email address</text>
        <path d="M402 133V149" className="system-caret" />
        <rect x={264} y={182} width={24} height={24} rx={rounded ? 12 : 4} className="system-accent system-shape" />
        <path d="m270 194 4 4 8-9" className="system-button-mark" />
        <text x={301} y={199} className="system-option-label">Keep me updated</text>
        <rect x={301} y={212} width={92} height={6} rx={3} className="system-placeholder" />
      </g>
    </svg>
    {!isPreview && <Text as="p" type="supporting" color="secondary" aria-live="off">{colors[color]} accent · {rounded ? "Rounded" : "Soft"} corners. Shared styles keep the components connected.</Text>}
  </VStack>;

  return isPreview ? <VStack className="system-overview-preview" gap={0}>{content}</VStack> : <Card className="course-hero-figure system-overview-hero" padding={4}>{content}</Card>;
}
