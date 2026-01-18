import { useState } from "react";
import { Copy, Check, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface CryptoValueProps {
  label: string;
  value: string | null;
  tooltip?: string;
  isSecret?: boolean;
  className?: string;
}

export function CryptoValue({ label, value, tooltip, isSecret = false, className }: CryptoValueProps) {
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const handleCopy = async () => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const displayValue = isSecret && !revealed 
    ? value?.replace(/./g, '•').slice(0, 40) + '...'
    : value;

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">{label}</span>
          {tooltip && (
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="w-4 h-4 rounded-full bg-secondary flex items-center justify-center text-xs text-muted-foreground hover:bg-muted transition-colors">
                  ?
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-xs">
                <p className="text-sm">{tooltip}</p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>
        <div className="flex items-center gap-1">
          {isSecret && value && (
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => setRevealed(!revealed)}
            >
              {revealed ? (
                <EyeOff className="w-3.5 h-3.5 text-muted-foreground" />
              ) : (
                <Eye className="w-3.5 h-3.5 text-muted-foreground" />
              )}
            </Button>
          )}
          {value && (
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={handleCopy}
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-primary" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-muted-foreground" />
              )}
            </Button>
          )}
        </div>
      </div>
      <div className={cn(
        "p-3 rounded-lg bg-secondary/50 border border-border min-h-[60px] flex items-center",
        !value && "items-center justify-center"
      )}>
        {value ? (
          <code className={cn(
            "crypto-value text-foreground",
            isSecret && !revealed && "blur-sm select-none"
          )}>
            {displayValue}
          </code>
        ) : (
          <span className="text-muted-foreground text-sm italic">Not generated yet</span>
        )}
      </div>
    </div>
  );
}
