import { ThemeProvider as NextThemeProvider } from "next-themes";
import { PropsWithChildren } from "react";

export const Providers = ({ children }: PropsWithChildren) => {
  return (
    <NextThemeProvider attribute="class" enableSystem={false} defaultTheme="dark">
      {children}
    </NextThemeProvider>
  );
};
