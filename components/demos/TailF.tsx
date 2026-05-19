"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type TailFProps = {
  active: boolean;
};

// Plausible Unix log lines. Timestamps are rendered live so the stream
// reads as a real tail rather than a canned loop.
const LOG_TEMPLATES = [
  "cron.daemon: rotating logs",
  "sshd[2104]: accepted publickey for jdub from 10.0.0.14",
  "kernel: usb 1-1: new high-speed device",
  "systemd[1]: Started Daily apt download activities.",
  "nginx[834]: 200 GET /assets/app.css 12ms",
  "postgres[1422]: autovacuum: ANALYZE public.sessions",
  "dhclient[918]: bound to 192.168.1.42 -- renewal in 1742 seconds",
  "kernel: CPU0: Package temperature above threshold",
  "anacron[2351]: Job `cron.weekly' started",
  "nginx[834]: 304 GET /robots.txt 4ms",
  "sshd[2128]: pam_unix(sshd:session): session opened for user jdub",
  "systemd-resolved[612]: positive cache hit for archlinux.org",
  "rsyslogd[702]: action 'action 0' resumed",
  "kernel: wlp3s0: associated with bssid 1c:7e:e5:9a:0a:1c",
  "snmpd[1004]: connection from UDP 127.0.0.1:43122 accepted",
];

function pad(n: number): string {
  return n < 10 ? `0${n}` : n.toString();
}

function nowStamp(d: Date): string {
  return `[${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}]`;
}

const MAX_LINES = 8;

export function TailF({ active }: TailFProps) {
  const reduce = useReducedMotion();
  const cursorRef = useRef<number>(0);
  // Static seed lines for the reduced-motion / inactive state.
  const staticLines = LOG_TEMPLATES.slice(0, 5).map((tmpl, i) => {
    const d = new Date();
    d.setSeconds(d.getSeconds() - (5 - i) * 2);
    return `${nowStamp(d)} ${tmpl}`;
  });

  const [lines, setLines] = useState<string[]>(() => staticLines);

  useEffect(() => {
    if (reduce || !active) {
      setLines(staticLines);
      return;
    }
    const id = setInterval(() => {
      setLines((prev) => {
        const tmpl = LOG_TEMPLATES[cursorRef.current % LOG_TEMPLATES.length];
        cursorRef.current += 1;
        const stamped = `${nowStamp(new Date())} ${tmpl}`;
        const next = [...prev, stamped];
        if (next.length > MAX_LINES) next.shift();
        return next;
      });
    }, 1200);
    return () => clearInterval(id);
    // staticLines is intentionally regenerated only on (re)mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, reduce]);

  return (
    <div
      style={{
        background: "var(--color-night)",
        color: "var(--color-muted-on-dark)",
        fontFamily: "var(--font-mono)",
        fontSize: "11px",
        lineHeight: 1.5,
        padding: "10px 12px",
        borderRadius: 2,
        height: 140,
        overflow: "hidden",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        whiteSpace: "nowrap",
      }}
      aria-label="An animated Unix tail -f log stream."
      role="log"
    >
      {lines.map((line, i) => (
        <div
          key={`${line}-${i}`}
          style={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            opacity: i < lines.length - 5 ? 0.4 : 1,
          }}
        >
          {line}
        </div>
      ))}
    </div>
  );
}
