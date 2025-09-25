import Intro from '../components/intro/Intro'

import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta = {
    title: "Intro page",
    component: Intro,
    parameters: {
        layout: 'centered'
    },
    tags: ['autodocs'],
} satisfies Meta<typeof Intro>;

export default meta;
type Story = StoryObj<typeof meta>;

export const IntroPage: Story = {

}