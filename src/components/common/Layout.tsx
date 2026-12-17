import Navbar from './Navbar';

interface NavItem {
  slug: string;
  title: string;
}

interface LayoutProps {
  children?: React.ReactNode;
  projects?: NavItem[];
  blogs?: NavItem[];
}

const Layout = ({ children, projects = [], blogs = [] }: LayoutProps) => {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute top-0 bottom-0 -left-2 z-0 w-2 border-r border-neutral-200 md:-left-6 md:w-6 dark:border-neutral-800 dark:opacity-60"></div>

      <div className="pointer-events-none absolute top-0 -right-2 bottom-0 z-0 w-2 border-l border-neutral-200 md:-right-6 md:w-6 dark:border-neutral-800 dark:opacity-60"></div>
      <Navbar projects={projects} blogs={blogs} />

      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default Layout;
