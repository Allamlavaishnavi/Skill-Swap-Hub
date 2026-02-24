import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  pending: "bg-highlight/20 text-highlight-foreground border-highlight/30",
  accepted: "bg-accent/20 text-accent border-accent/30",
  completed: "bg-primary/15 text-primary border-primary/30",
  rejected: "bg-destructive/15 text-destructive border-destructive/30",
  cancelled: "bg-muted text-muted-foreground border-muted",
};

const SwapStatusBadge = ({ status }: { status: string }) => (
  <Badge variant="outline" className={cn("rounded-2xl capitalize font-medium", statusColors[status])}>
    {status}
  </Badge>
);

export default SwapStatusBadge;
