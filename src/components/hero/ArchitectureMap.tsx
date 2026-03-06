"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Globe, Box, Network, Database, Cloud, GitBranch } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const nodes = [
  {
    id: "browser",
    icon: Globe,
    label: "Browser",
    sublabel: "User Interface",
    position: { top: "0%", left: "50%", x: "-50%" },
  },
  {
    id: "nextjs",
    icon: Box,
    label: "Next.js",
    sublabel: "Web Framework",
    position: { top: "22%", left: "50%", x: "-50%" },
  },
  {
    id: "api",
    icon: Network,
    label: "API",
    sublabel: "Backend Services",
    position: { top: "44%", left: "25%", x: "-50%" },
  },
  {
    id: "database",
    icon: Database,
    label: "Database",
    sublabel: "Data Layer",
    position: { top: "44%", left: "75%", x: "-50%" },
  },
  {
    id: "azure",
    icon: Cloud,
    label: "Azure",
    sublabel: "Cloud Infrastructure",
    position: { top: "66%", left: "50%", x: "-50%" },
  },
  {
    id: "devops",
    icon: GitBranch,
    label: "DevOps",
    sublabel: "CI/CD Pipeline",
    position: { top: "88%", left: "50%", x: "-50%" },
  },
];

const connections = [
  { from: "browser", to: "nextjs" },
  { from: "nextjs", to: "api" },
  { from: "nextjs", to: "database" },
  { from: "api", to: "database" },
  { from: "api", to: "azure" },
  { from: "azure", to: "devops" },
];

function getNodePosition(nodeId: string) {
  const node = nodes.find((n) => n.id === nodeId);
  if (!node) return { x1: 0, y1: 0, x2: 0, y2: 0 };

  const x = parseFloat(node.position.left) / 100;
  const y = parseFloat(node.position.top) / 100;

  return {
    x1: x * 400,
    y1: y * 380,
  };
}

function ArchitectureNode({
  node,
  index,
}: {
  node: (typeof nodes)[0];
  index: number;
}) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !nodeRef.current) return;

    gsap.to(nodeRef.current, {
      y: -4,
      duration: 2 + Math.random() * 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: index * 0.3,
    });

    return () => {
      gsap.killTweensOf(nodeRef.current);
    };
  }, [reducedMotion, index]);

  return (
    <div
      ref={nodeRef}
      className="absolute flex w-[105px] flex-col items-center rounded-xl border border-white/10 bg-bg-secondary/60 p-3 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.25)]"
      style={{
        top: node.position.top,
        left: node.position.left,
        transform: `translateX(${node.position.x})`,
      }}
    >
      <node.icon size={20} className="text-purple-300" />
      <span className="mt-2 text-sm font-medium text-text-primary">
        {node.label}
      </span>
      <span className="mt-0.5 text-xs text-text-muted">{node.sublabel}</span>
    </div>
  );
}

export default function ArchitectureMap() {
  const svgRef = useRef<SVGSVGElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !svgRef.current) return;

    const paths = svgRef.current.querySelectorAll(".connection-path");

    paths.forEach((path) => {
      const length = (path as SVGPathElement).getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 2,
        ease: "power2.inOut",
        delay: 0.5,
      });
    });

    return () => {
      gsap.killTweensOf(paths);
    };
  }, [reducedMotion]);

  return (
    <div className="relative h-[380px] w-[400px]" aria-hidden="true">
      {/* Connection lines */}
      <svg
        ref={svgRef}
        className="absolute inset-0 h-full w-full"
        style={{ overflow: "visible" }}
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(139,92,246,0.6)" />
            <stop offset="100%" stopColor="rgba(139,92,246,0.3)" />
          </linearGradient>
        </defs>
        {connections.map((conn, i) => {
          const fromPos = getNodePosition(conn.from);
          const toPos = getNodePosition(conn.to);
          const midY = (fromPos.y1 + toPos.y1) / 2;

          const pathD = `M ${fromPos.x1} ${fromPos.y1} Q ${fromPos.x1} ${midY} ${toPos.x1} ${toPos.y1}`;

          return (
            <path
              key={i}
              d={pathD}
              className="connection-path"
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth="1.5"
              strokeLinecap="round"
              style={{
                opacity: 0.6,
              }}
            />
          );
        })}
      </svg>

      {/* Nodes */}
      {nodes.map((node, index) => (
        <ArchitectureNode key={node.id} node={node} index={index} />
      ))}
    </div>
  );
}
