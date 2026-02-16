import { cn } from "@/lib/utils";

const Title = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <h2 className={cn("text-2xl tracking-wide font-lexend-mega", className)}>
      {children}
    </h2>
  );
};

const SubTitle = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <h3 className={cn("font-semibold font-sans", className)}>{children}</h3>
  );
};

const SubText = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  // ✅ changed <p> to <div> to avoid hydration and nesting issues
  return (
    <div className={cn("text-gray-600 text-sm", className)}>
      {children}
    </div>
  );
};

export { Title, SubTitle, SubText };
