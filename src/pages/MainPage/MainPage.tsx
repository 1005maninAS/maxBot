import { Button, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

interface DefaultTabs {
  id: number;
  label: string;
  description: string;
  url: string;
}

const MAIN_TABS: DefaultTabs[] = [
  {
    id: 1,
    label: "Рассеять туман",
    description: "Задать вопрос аналитику ",
    url: "/ask",
  },
  {
    id: 2,
    label: "Генератор  замыслов",
    url: "/tz",
    description: "Получить невыполнимое задание",
  },
];

// interface Props {
//   userId: string;
//   userName: string;
// }

export default function MainPage() {
  const navigate = useNavigate();
  return (
    <Stack sx={{ alignItems: "center" }}>
      <Typography variant="subtitle1" sx={{ wordBreak: "break-all" }}>
        {window.WebApp.initData}
      </Typography>
      <Typography variant="h4">Требования в тумане</Typography>
      <Typography variant="h6">Симулятор корпоративного абсурда</Typography>
      <iframe
        src="/agree.pdf"
        title="Пользовательское соглашение"
        className="agreement-frame"
      />
       <a href="/agree.pdf" target="_blank" rel="noopener noreferrer">
        Открыть в полном размере
      </a>

      <Typography variant="subtitle1">
        Броди по туману требований, задавай вопросы в пустоту и собирай бинго
        болей.
      </Typography>
      {MAIN_TABS.map((tab) => (
        <Button key={tab.id} onClick={() => navigate(tab.url)}>
          <Stack>
            <Typography variant="h6">{tab.label}</Typography>
            <Typography variant="body1">{tab.description}</Typography>
          </Stack>
        </Button>
      ))}
    </Stack>
  );
}
