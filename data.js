/* December HOD | 30 Oct – 2 Dec 2026 */
const deckData = {
  "title": "IT Update & Progress",
  "subtitle": "December HOD briefing",
  "preparedBy": "Prepared by: IT Department",
  "reportDate": "HOD Meeting: 3 December 2026",
  "company": "Mountain Torq Sdn. Bhd.",
  "slides": [
    {
      "type": "hero",
      "label": "Cover",
      "title": "IT Update & Progress",
      "eyebrow": "December HOD",
      "subtitle": "30 October – 2 December 2026",
      "chips": []
    },
    {
      "type": "summary",
      "label": "Overview",
      "title": "December IT Overview",
      "subtitle": "Reporting period: 30 October – 2 December 2026",
      "stats": [
        {
          "value": "80%",
          "label": "KK preventive maintenance",
          "tone": "warning"
        },
        {
          "value": "100%",
          "label": "KP & PH maintenance",
          "tone": "success"
        },
        {
          "value": "0",
          "label": "Major Trend Micro risks reported",
          "tone": "success"
        },
        {
          "value": "RM1,076",
          "label": "Approved RAM purchase",
          "tone": "info"
        },
        {
          "value": "50 GB",
          "label": "PH priority data allocation",
          "tone": "purple"
        }
      ],
      "highlights": [
        "KP internet monitoring completed; Unifi is slightly faster overall.",
        "PH Starlink investigation completed; improved monitoring proposed.",
        "MT-OMS prototype developed; item movement history requires amendment.",
        "PHP2Shell vendor review updated: ABSS and SQL not affected, as reported.",
        "Website launch awaits further instruction; PH CCTV remains KIV."
      ]
    },
    {
      "type": "timeline",
      "label": "Maintenance",
      "title": "Preventive Maintenance",
      "subtitle": "Progress by location",
      "items": [
        {
          "title": "KK Office",
          "tag": "80% Complete",
          "details": "Awaiting Eizzat to continue Accounts-side computers, network equipment and security checks."
        },
        {
          "title": "Kinabalu Park",
          "tag": "100% Complete",
          "details": "Previously completed."
        },
        {
          "title": "Pendant Hut",
          "tag": "100% Complete",
          "details": "Previously completed."
        }
      ]
    },
    {
      "type": "cards",
      "label": "KP Internet",
      "title": "KP U Mobile vs Unifi",
      "subtitle": "Final monitoring findings",
      "cards": [
        {
          "title": "U Mobile",
          "status": "Monitoring completed",
          "tone": "info",
          "details": [
            "More stable in the previous October monitoring period.",
            "Overall speed slightly lower than Unifi."
          ],
          "photos": []
        },
        {
          "title": "Unifi",
          "status": "Monitoring completed",
          "tone": "info",
          "details": [
            "Slightly faster overall than the mobile connection.",
            "KP Unifi is less stable than KK Office Unifi."
          ],
          "photos": []
        },
        {
          "title": "Recommendation",
          "status": "For consideration",
          "tone": "warning",
          "details": [
            "Prioritise operational stability when deciding the primary connection.",
            "No final primary/backup change confirmed."
          ],
          "photos": []
        }
      ]
    },
    {
      "type": "starlink",
      "label": "PH Starlink",
      "title": "PH Starlink Data Usage",
      "subtitle": "50 GB priority data · investigation findings as of 1 December 2026",
      "periods": [
        [
          "16 Aug – 15 Sept",
          "18 Aug",
          3,
          167,
          61.3
        ],
        [
          "16 Sept – 15 Oct",
          "20 Sept",
          5,
          135,
          46.7
        ],
        [
          "16 Oct – 15 Nov",
          "20 Oct",
          5,
          151,
          33.7
        ],
        [
          "16 Nov – 15 Dec",
          "23 Nov",
          8,
          73,
          16.85
        ]
      ],
      "notes": [
        "November cycle: 50 GB depleted on 23 November, after 8 calendar days.",
        "Dropbox was a significant contributor. In the investigated records, 31.86 GB of 39.68 GB on the OIC laptop was attributed to Dropbox (80.3%).",
        "Dropbox upload figures alone do not establish the overall cause; the exact reason for priority data depletion remains unconfirmed.",
        "Current cycle totals are partial, through 1 December."
      ]
    },
    {
      "type": "cards",
      "label": "PH Network",
      "title": "PH Network Equipment Proposal",
      "subtitle": "Improve visibility of device and application data usage",
      "cards": [
        {
          "title": "Existing: TP-Link TL-ER6020",
          "status": "Current",
          "tone": "neutral",
          "details": [
            "Limited device/application usage visibility and historical reporting."
          ],
          "photos": []
        },
        {
          "title": "Proposed: UniFi Cloud Gateway Max",
          "status": "Proposed",
          "tone": "warning",
          "details": [
            "More detailed device and application traffic monitoring.",
            "Centralised management and improved historical visibility."
          ],
          "photos": []
        },
        {
          "title": "Estimated overall budget",
          "status": "RM2,500",
          "tone": "warning",
          "details": [
            "For Management consideration; purchase not confirmed."
          ],
          "photos": []
        }
      ]
    },
    {
      "type": "cards",
      "label": "M365 Review",
      "title": "Microsoft 365 & Email Hosting",
      "subtitle": "Proposed arrangements; no migration decision confirmed",
      "cards": [
        {
          "title": "Microsoft 365",
          "status": "Recommendation",
          "tone": "info",
          "details": [
            "Retain licences for Madam, Fae and RSVN based on usage.",
            "Continue using Microsoft Teams for meetings."
          ],
          "photos": []
        },
        {
          "title": "Shared storage",
          "status": "Recommendation",
          "tone": "info",
          "details": [
            "Consider NAS for shared storage and remote access.",
            "Preventive maintenance every six months."
          ],
          "photos": []
        }
      ]
    },
    {
      "type": "gallery",
      "label": "MT-OMS",
      "title": "MT-OMS · Accounts System",
      "subtitle": "Prototype developed · amendment required",
      "details": [
        "Developed based on the workflow discussed with Accounts.",
        "Amendment: track each individual item's movement and history.",
        "Offline demonstration only; figures shown are demo data, not actual operational records."
      ],
      "photos": [
        "Screenshot 2026-12-03 085302.png",
        "Screenshot 2026-12-03 085613.png",
        "Screenshot 2026-12-03 085626.png",
        "Screenshot 2026-12-03 085639.png",
        "Screenshot 2026-12-03 085650.png"
      ]
    },
    {
      "type": "cards",
      "label": "Security",
      "title": "IT Security Update",
      "subtitle": "PHP2Shell review and Trend Micro monitoring",
      "cards": [
        {
          "title": "PHP2Shell review",
          "status": "Updated / closed",
          "tone": "success",
          "details": [
            "ABSS and SQL reported not affected by PHP2Shell.",
            "Previously reviewed internal systems and relevant vendors had no identified direct PHP2Shell exposure, within the scope reviewed."
          ],
          "photos": []
        },
        {
          "title": "Trend Micro",
          "status": "Monitoring",
          "tone": "success",
          "details": [
            "No major security risk reported since the last HOD meeting."
          ],
          "photos": []
        }
      ]
    },
    {
      "type": "cards",
      "label": "Project Status",
      "title": "Website & CCTV",
      "subtitle": "Current status only",
      "cards": [
        {
          "title": "Company website launch",
          "status": "Pending",
          "tone": "warning",
          "details": [
            "Awaiting further instruction."
          ],
          "photos": []
        },
        {
          "title": "PH CCTV installation",
          "status": "KIV",
          "tone": "neutral",
          "details": [
            "No further installation update."
          ],
          "photos": []
        }
      ]
    },
    {
      "type": "cards",
      "label": "Support 01–02",
      "title": "IT Support · 01–02",
      "subtitle": "Service continuity and PC maintenance",
      "cards": [
        {
          "title": "01 · Microsoft 365 outage",
          "status": "Resolved",
          "tone": "success",
          "details": [
            "Limited disruption; Outlook email routing via IPServerOne with local POP3 storage.",
            "Teams sign-in and Outlook send/receive issues reported by two users; both resolved."
          ],
          "photos": [
            "image(20261203-011547).png"
          ]
        },
        {
          "title": "02 · Asuzerita's PC boot issue",
          "status": "Resolved",
          "tone": "success",
          "details": [
            "SSD health checked (97%); cleared CMOS and tested RAM individually.",
            "PC boot restored; OCCT stability test conducted."
          ],
          "photos": [
            "image(20261203-011637).png",
            "image(20261203-011642).png",
            "image(20261203-011647).png",
            "image(20261203-011652).png"
          ]
        }
      ]
    },
    {
      "type": "cards",
      "label": "Support 03–04",
      "title": "IT Support · 03–04",
      "subtitle": "Hardware purchase and user assistance",
      "cards": [
        {
          "title": "03 · RAM purchase",
          "status": "Approved / inventory updated",
          "tone": "success",
          "details": [
            "Four 8 GB DDR4 RAM sticks approved at RM269 each (RM1,076 total).",
            "Upgrade recommended for older KP and KK computers to improve multitasking."
          ],
          "photos": []
        },
        {
          "title": "04 · Teams login (16 Nov)",
          "status": "Completed",
          "tone": "success",
          "details": [
            "Carmella (MT-RSVN-04): access restored and functionality verified.",
            "May overlap with the outage report; not counted as a separate unique incident."
          ],
          "photos": []
        }
      ]
    },
    {
      "type": "cards",
      "label": "Support 05–06",
      "title": "IT Support · 05–06",
      "subtitle": "Monitor and printer service",
      "cards": [
        {
          "title": "05 · KP monitor replacement (16 Nov)",
          "status": "Replaced / diagnosis ongoing",
          "tone": "warning",
          "details": [
            "Faulty Philips monitor replaced with AOC monitor from KP-04.",
            "Philips returned to KK with help from Ros and Pam; diagnosis ongoing."
          ],
          "photos": [
            "image(20261203-012354).png",
            "image(20261203-012359).png"
          ]
        },
        {
          "title": "06 · Accounts printer (19–20 Nov)",
          "status": "Resolved",
          "tone": "success",
          "details": [
            "Faded printing reported on DocuCentre S2520.",
            "Capital arranged technician; toner replaced and print quality restored."
          ],
          "photos": [
            "image(20261203-012926).png",
            "image(20261203-013011).png"
          ]
        }
      ]
    },
    {
      "type": "cards",
      "label": "Support 07–08",
      "title": "IT Support · 07–08",
      "subtitle": "Connectivity and printer monitoring",
      "cards": [
        {
          "title": "07 · Starlink router (23 Nov)",
          "status": "Resolved",
          "tone": "success",
          "details": [
            "Direct Starlink connection working; router had no internet.",
            "John restarted the router and connectivity was restored."
          ],
          "photos": []
        },
        {
          "title": "08 · Printer meter reading (26 Nov)",
          "status": "Completed",
          "tone": "success",
          "details": [
            "Capital completed remote meter reading setup; printing normal.",
            "Technician reminded to notify IT before future visits."
          ],
          "photos": [
            "image(20261203-013253).png"
          ]
        }
      ]
    },
    {
      "type": "cards",
      "label": "Support 09–10",
      "title": "IT Support · 09–10",
      "subtitle": "Computer hardware repairs",
      "cards": [
        {
          "title": "09 · Vince's intermittent HDD (26 Nov)",
          "status": "Completed / monitoring",
          "tone": "success",
          "details": [
            "Spare PSU installed; D: drive and Outlook access restored.",
            "Email send/receive tests successful."
          ],
          "photos": [
            "image(20261203-013328).png",
            "image(20261203-013331).png",
            "image(20261203-013334).png",
            "image(20261203-013341).png"
          ]
        },
        {
          "title": "10 · Ferdinand's RAM (27 Nov report)",
          "status": "Completed",
          "tone": "success",
          "details": [
            "MT-KK-03 upgraded from 8 GB to 16 GB DDR4.",
            "Idle memory utilisation approximately 62% → 28%; no instability during testing."
          ],
          "photos": [
            "image(20261203-013451).png",
            "image(20261203-013443).png",
            "image(20261203-013435).png"
          ]
        }
      ]
    },
    {
      "type": "cards",
      "label": "Support 11",
      "title": "IT Support · 11",
      "subtitle": "Outlook reminder issue",
      "cards": [
        {
          "title": "11 · Fae’s Outlook reminders",
          "status": "Pending investigation",
          "tone": "warning",
          "details": [
            "Fae continues to receive Outlook reminders from RSVN even though the reminders have been removed.",
            "IT will investigate the issue this week."
          ],
          "photos": []
        }
      ]
    },
    {
      "type": "closing",
      "label": "Closing",
      "title": "Merry Christmas & Thank You!",
      "subtitle": "Mountain Torq · IT Department",
      "notes": [
        "Wishing everyone a joyful festive season and a smooth December."
      ]
    }
  ]
};
