import type { Meta, StoryObj } from "@storybook/react";
import CharacterDetails from "./CharacterDetails";
import { BrowserRouter } from "react-router-dom";

const meta: Meta<typeof CharacterDetails> = {
  title: "Components/CharacterDetails",
  component: CharacterDetails,
  decorators: [
    (Story) => (
      <BrowserRouter>
        <Story />
      </BrowserRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
