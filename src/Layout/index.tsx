import { Header } from "./Header";
import "./style.css";

export function Layout(props: { children: JSX.Element }) {
  return (
    <div>
      <Header />

      <main className="px-8">
        { props.children }
      </main>
    </div>
  );
}
