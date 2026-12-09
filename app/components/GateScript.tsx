"use client";
import { useRef } from "react";
import { useServerInsertedHTML } from "next/navigation";
import { gateScript } from "../lib/gate";

/**
 * Injeta o script do portão só no HTML vindo do servidor. Ele roda antes da
 * pintura e marca o <html>; como não faz parte da árvore do React, o cliente
 * nunca renderiza esse <script> (é o que evitava o aviso "Encountered a script
 * tag" quando o layout era renderizado no cliente, como no 404).
 */
export const GateScript = () => {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script dangerouslySetInnerHTML={{ __html: gateScript }} />;
  });

  return null;
};
