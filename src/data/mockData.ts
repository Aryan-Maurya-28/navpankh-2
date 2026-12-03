import { Opportunity, CommunityPost, UserProfile } from '../types';

export const INITIAL_USER_PROFILE: UserProfile = {
  name: '',
  location: '',
  disabilityCategory: [],
  educationLevel: '',
  goals: ['learn', 'earn'],
  udidStatus: 'Not Registered',
  udidMaskedNumber: '',
};

export const OPPORTUNITIES: Opportunity[] = [];
export const COMMUNITY_POSTS: CommunityPost[] = [];
