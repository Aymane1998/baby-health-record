import type { ReactNode } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";

interface MyCardProps {
  title?: string;
  description?: string;
  count?: number;
  children?: ReactNode;
  footer?: ReactNode;
  hasAction?: boolean;
  actionsContent?: ReactNode;
  icon?: ReactNode;
}

const MyCard = ({
  description,
  icon,
  title,
  count,
  children,
  footer,
  hasAction,
  actionsContent,
}: MyCardProps) => {
  return (
    <Card className="rounded-2xl h-fit shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-xl">
        <div className="flex items-center gap-3">
          {icon}
          {title}
        </div>
        {count !== undefined && (
          <Badge className="bg-gray-200 text-black">
            {count}
          </Badge>
  )}
        </CardTitle>

        {description && (
          <CardDescription>{description}</CardDescription>
        )}
      </CardHeader>

      {children && <CardContent>{children}</CardContent>}

      {footer && <CardFooter>{footer}</CardFooter>}
      {hasAction && <CardAction>{actionsContent}</CardAction>}
    </Card>
  );
};

export default MyCard;