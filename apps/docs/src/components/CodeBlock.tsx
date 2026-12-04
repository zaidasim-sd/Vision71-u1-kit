import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@vision71/ui";

export function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="relative rounded-[var(--radius-md)] border border-border bg-surface p-4 font-mono text-xs text-foreground overflow-x-auto">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Copy code"
        onClick={handleCopy}
        className="absolute right-2 top-2 size-7"
      >
        {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
      </Button>
      <pre className="pr-8 whitespace-pre-wrap break-words">{code}</pre>
    </div>
  );
}
