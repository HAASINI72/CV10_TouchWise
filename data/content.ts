
import React from 'react';
import type { GuideTopic } from '../types';
import { PhoneIcon, CameraIcon, WalletIcon, VideoIcon } from '../components/Icons';
import ContactsPractice from '../pages/practice/ContactsPractice';
import CameraPractice from '../pages/practice/CameraPractice';
import VideoCallPractice from '../pages/practice/VideoCallPractice';
import PaymentsPractice from '../pages/practice/PaymentsPractice';

export const GUIDE_TOPICS: GuideTopic[] = [
  {
    id: 'contacts',
    titleKey: 'contacts_title',
    descriptionKey: 'contacts_description',
    Icon: PhoneIcon,
    path: '/contacts',
    color: 'sky',
    guideContent: [
        {
            titleKey: "contacts_section1_title",
            steps: [
                {
                    headingKey: "contacts_step1_heading",
                    descriptionKey: "contacts_step1_description",
                },
                {
                    headingKey: "contacts_step2_heading",
                    descriptionKey: "contacts_step2_description",
                },
                {
                    headingKey: "contacts_step3_heading",
                    descriptionKey: "contacts_step3_description",
                },
                {
                    headingKey: "contacts_step4_heading",
                    descriptionKey: "contacts_step4_description",
                }
            ],
            practice: React.createElement(ContactsPractice)
        }
    ]
  },
  {
    id: 'camera',
    titleKey: 'camera_title',
    descriptionKey: 'camera_description',
    Icon: CameraIcon,
    path: '/camera',
    color: 'amber',
    guideContent: [
        {
            titleKey: "camera_section1_title",
            steps: [
                {
                    headingKey: "camera_step1_heading",
                    descriptionKey: "camera_step1_description",
                },
                {
                    headingKey: "camera_step2_heading",
                    descriptionKey: "camera_step2_description",
                },
                {
                    headingKey: "camera_step3_heading",
                    descriptionKey: "camera_step3_description",
                },
                {
                    headingKey: "camera_step4_heading",
                    descriptionKey: "camera_step4_description",
                }
            ],
            practice: React.createElement(CameraPractice)
        }
    ]
  },
  {
    id: 'payments',
    titleKey: 'payments_title',
    descriptionKey: 'payments_description',
    Icon: WalletIcon,
    path: '/payments',
    color: 'emerald',
    guideContent: [
        {
            titleKey: "payments_section1_title",
            steps: [
                {
                    headingKey: "payments_step1_heading",
                    descriptionKey: "payments_step1_description",
                },
                {
                    headingKey: "payments_step2_heading",
                    descriptionKey: "payments_step2_description",
                },
                {
                    headingKey: "payments_step3_heading",
                    descriptionKey: "payments_step3_description",
                },
                {
                    headingKey: "payments_step4_heading",
                    descriptionKey: "payments_step4_description",
                }
            ],
            practice: React.createElement(PaymentsPractice),
            tipsKeys: [
                "payments_tip1",
                "payments_tip2",
                "payments_tip3",
                "payments_tip4"
            ]
        }
    ]
  },
  {
    id: 'videocall',
    titleKey: 'videocall_title',
    descriptionKey: 'videocall_description',
    Icon: VideoIcon,
    path: '/videocall',
    color: 'fuchsia',
    guideContent: [
        {
            titleKey: "videocall_section1_title",
            steps: [
                {
                    headingKey: "videocall_step1_heading",
                    descriptionKey: "videocall_step1_description",
                },
                {
                    headingKey: "videocall_step2_heading",
                    descriptionKey: "videocall_step2_description",
                },
                {
                    headingKey: "videocall_step3_heading",
                    descriptionKey: "videocall_step3_description",
                },
                {
                    headingKey: "videocall_step4_heading",
                    descriptionKey: "videocall_step4_description",
                }
            ],
            practice: React.createElement(VideoCallPractice)
        }
    ]
  }
];