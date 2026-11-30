import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { HStack } from "@astryxdesign/core/HStack";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { Pause, Play } from "reicon-react";
import { useEffect, useId, useRef, useState } from "react";

const colors = ["Terracotta", "Slate", "Teal"] as const;
const corners = ["Soft", "Rounded"] as const;

/** One shared decision updates every specimen; it never changes the app's theme. */
export function OverviewSystem({ isPreview = false }: { isPreview?: boolean }) {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const figure = useRef<HTMLElement>(null);
  const drawingId = useId();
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
    hoverArea?.addEventListener("pointerenter", enter);
    hoverArea?.addEventListener("pointerleave", leave);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updateMotion);
      hoverArea?.removeEventListener("pointerenter", enter);
      hoverArea?.removeEventListener("pointerleave", leave);
    };
  }, [isPreview]);

  useEffect(() => {
    if (paused || hovered || focused || !inView || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setStep((previous) => (previous + 1) % 6);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused, hovered, focused, inView, reducedMotion]);

  const controls = <HStack gap={0} className={isPreview ? "system-preview-controls library-chart-controls" : "system-overview-controls"}>
    <Button label="Color" aria-label="Change shared color" aria-controls={drawingId} variant="ghost" size="sm" onClick={() => {
      setStep((previous) => Math.floor(previous / 3) * 3 + (previous + 1) % 3);
      setPaused(true);
    }} />
    <Button label="Corners" aria-label="Change component corners" aria-controls={drawingId} variant="ghost" size="sm" onClick={() => {
      setStep((previous) => (previous + 3) % 6);
      setPaused(true);
    }} />
    {!reducedMotion && <IconButton label={paused ? "Play shared style animation" : "Pause shared style animation"} tooltip={paused ? "Play shared style animation" : "Pause shared style animation"} variant="ghost" size="sm" icon={paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />} onClick={() => setPaused((previous) => !previous)} />}
  </HStack>;

  const content = <VStack as="figure" ref={figure} gap={0} className="system-overview-figure" data-color={color} data-rounded={rounded || undefined} aria-label="Explore shared styles across components"
    onFocusCapture={() => setFocused(true)}
    onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }}>
    {isPreview ? controls : <HStack gap={2} justify="between" align="center" wrap="wrap"><Text as="p" weight="semibold">One change. Every component.</Text>{controls}</HStack>}
    <svg id={drawingId} viewBox="0 0 480 270" className="system-overview-drawing" role="img" aria-label={`${colors[color]} shared accent with ${rounded ? "rounded" : "soft"} corners applied to a button, field, and selected option.`}>
      <text x={48} y={52} className="system-drawing-label">SHARED STYLES</text>
      <g className="system-connectors" aria-hidden="true">
        <path d="M174 140H214V87H250 M214 140H250 M214 140V201H250" />
        <circle cx={214} cy={140} r={3} />
        {[87, 140, 201].map((y) => <circle key={y} cx={250} cy={y} r={3} />)}
      </g>
      <g aria-hidden="true">
        <rect x={48} y={76} width={126} height={128} rx={10} className="system-source-panel" />
        <rect x={64} y={92} width={36} height={36} rx={rounded ? 18 : 6} className="system-accent system-shape" />
        <text x={64} y={151} className="system-token-title">Accent</text>
        <text x={64} y={174} className="system-token-value">{colors[color]}</text>
        <circle cx={141} cy={168} r={4} className="system-accent" />
        <rect x={264} y={68} width={168} height={38} rx={rounded ? 19 : 6} className="system-accent system-shape" />
        <path d="m285 87 4 4 8-9" className="system-button-mark" />
        <text x={313} y={92} className="system-button-label">Continue</text>
        <rect x={264} y={122} width={168} height={38} rx={rounded ? 19 : 6} className="system-field system-shape" />
        <text x={280} y={146} className="system-field-label">Email address</text>
        <path d="M402 133V149" className="system-caret" />
        <rect x={264} y={182} width={24} height={24} rx={rounded ? 12 : 4} className="system-accent system-shape" />
        <path d="m270 194 4 4 8-9" className="system-button-mark" />
        <text x={301} y={199} className="system-option-label">Keep me updated</text>
        <rect x={301} y={212} width={92} height={4} rx={2} className="system-placeholder" />
      </g>
    </svg>
    {!isPreview && <Text as="p" type="supporting" color="secondary" role="status" aria-live={paused ? "polite" : "off"} aria-atomic="true">{colors[color]} accent · {rounded ? "Rounded" : "Soft"} corners. Shared styles keep the components connected.</Text>}
  </VStack>;

  return isPreview ? <VStack className="system-overview-preview" gap={0}>{content}</VStack> : <Card className="course-hero-figure system-overview-hero" padding={4}>{content}</Card>;
}
