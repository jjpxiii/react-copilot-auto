import type { Meta, StoryObj } from "@storybook/react";
import SearchResults from "./SearchResults";
import { CharactersProvider } from "../context/CharactersContext";
import { BrowserRouter } from "react-router-dom";

const meta: Meta<typeof SearchResults> = {
  title: "Components/SearchResults",
  component: SearchResults,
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
