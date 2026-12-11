type PanelProps = {
  title: string;
  children: React.ReactNode;
};
export function Panel({ title, children }: PanelProps) {
  return (
    <>
      <h3>{title}</h3>
      {children}
    </>
  );
}
