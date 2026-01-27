import type { Meta, StoryObj } from "@storybook/react";
import Home from "./Home";
import { CharactersProvider } from "../context/CharactersContext";
import { BrowserRouter } from "react-router-dom";

const meta: Meta<typeof Home> = {
  title: "Components/Home",
  component: Home,
  decorators: [
    (Story) => (
      <BrowserRouter>
        <CharactersProvider>
          <Story />
        </CharactersProvider>
      </BrowserRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
