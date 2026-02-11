import type { Meta, StoryObj } from '@storybook/react-vite'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { configureStore, createSlice } from '@reduxjs/toolkit'
import { Navigation } from './Navigation'
import { mockUser } from '../../shared/models/mockData'

const createMockStore = (workStatus: 'looking' | 'passive' | 'not_looking' = 'passive') => {
  const userSlice = createSlice({
    name: 'user',
    initialState: {
      profile: { ...mockUser, workStatus },
    },
    reducers: {
      updateWorkStatus: (state, action) => {
        state.profile.workStatus = action.payload
      },
    },
  })

  return configureStore({
    reducer: {
      user: userSlice.reducer,
    },
  })
}

const meta = {
  title: 'Navigation/Navigation',
  component: Navigation,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Main navigation sidebar with links and user avatar. Features Glassmorphism styling with frosted glass effect.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Provider store={createMockStore()}>
        <BrowserRouter>
          <div style={{ 
            width: '280px',
            height: '100vh',
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(20px)',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.3)',
          }}>
            <Story />
          </div>
        </BrowserRouter>
      </Provider>
    ),
  ],
} satisfies Meta<typeof Navigation>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithActivelyLookingUser: Story = {
  decorators: [
    (Story) => (
      <Provider store={createMockStore('looking')}>
        <BrowserRouter>
          <div style={{ 
            width: '280px',
            height: '100vh',
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(20px)',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.3)',
          }}>
            <Story />
          </div>
        </BrowserRouter>
      </Provider>
    ),
  ],
}

export const WithNotAvailableUser: Story = {
  decorators: [
    (Story) => (
      <Provider store={createMockStore('not_looking')}>
        <BrowserRouter>
          <div style={{ 
            width: '280px',
            height: '100vh',
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(20px)',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.3)',
          }}>
            <Story />
          </div>
        </BrowserRouter>
      </Provider>
    ),
  ],
}
