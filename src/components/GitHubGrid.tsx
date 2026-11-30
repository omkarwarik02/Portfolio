import { GitHubCalendar } from "react-github-calendar";

const theme = {
  light: ["#ebebeb", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
  dark: ["#ebebeb", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
};

export function GitHubGrid() {
  return (
    <section className="flex flex-col gap-3.5">
      <h2 className="m-0 text-body font-medium">GitHub</h2>

      <GitHubCalendar
        username="omkarwarik02"
        colorScheme="light"
        theme={theme}
        blockSize={12}
        blockMargin={3}
        blockRadius={2}
        fontSize={14}
        transformData={(days) => days.slice(-182)}
        labels={{ totalCount: "{{count}} contributions in the last 6 months" }}
      />
    </section>
  );
}
