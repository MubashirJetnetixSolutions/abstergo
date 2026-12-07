import { articles as originalArticles } from './website';
const autodesk = [
  'Autodesk / Revit 2026 system requirements',
  'https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/System-requirements-for-Revit-2026-products.html',
];
const nvidia = [
  'NVIDIA / Compare GeForce laptop GPUs',
  'https://www.nvidia.com/en-us/geforce/laptops/compare/',
];
const isv = [
  'NVIDIA / ISV certifications',
  'https://www.nvidia.com/en-us/products/workstations/isv-certifications/',
];
const synology = [
  'Synology / NAS backup guidance',
  'https://kb.synology.com/en-ca/DSM/tutorial/How_to_back_up_your_Synology_NAS',
];
const microsoft = [
  'Microsoft / Windows Server hardware requirements',
  'https://learn.microsoft.com/en-us/windows-server/get-started/hardware-requirements',
];
const details = {
  'laptop-for-architects': {
    group: 'Professional',
    image: '/products/dell-precision-7680-cutout.png',
    imageAlt: 'Dell Precision professional workstation',
    readTime: '5 min',
    summary: 'Choose for the workflow you run, rather than the job title on your business card.',
    takeaways: [
      'Separate modelling from rendering requirements.',
      'Compare exact laptop configurations.',
      'Include portability and support in the decision.',
    ],
    sections: [
      [
        'There is no single architect’s laptop',
        'A practice producing drawings and documentation has a different workload from a studio building complex BIM models and real-time visualizations. Write down the applications and versions you use, the size of your active projects and whether rendering happens on your own device. That brief is more useful than a shopping list of impressive specifications.',
      ],
      [
        'Begin with your application requirements',
        'Check the publisher’s guidance for each important application. Autodesk separates Revit 2026 recommendations into workload tiers, including more complex models. Use the tier that resembles your projects as a starting point, then consider the other applications you run alongside it. A minimum requirement is not a promise of comfortable performance for every project.',
      ],
      [
        'Treat graphics and memory as separate decisions',
        'System memory and graphics memory serve different parts of the workflow. Ask whether your renderer uses the GPU and whether your scenes fit the exact GPU’s available memory. Balance that against the processor, system RAM, storage and cooling. Do not assume that two laptops with similar product names offer the same sustained experience.',
      ],
      [
        'Think about the working environment',
        'Will you carry the laptop to site, connect multiple displays or present work to clients? Confirm the exact ports, screen, charger weight and upgrade options. A portable machine and a desk-based workstation solve different problems; the right compromise depends on how often you move and where demanding work actually happens.',
      ],
      [
        'Turn the decision into a shortlist',
        'Compare two or three complete configurations against the same brief. Ask for relevant workload evidence using similar software and project complexity. The goal is a configuration you can explain: why its performance is sufficient, which compromises you accept and what support you expect after purchase.',
      ],
    ],
    checklist: [
      'Applications and exact versions',
      'Typical model and scene sizes',
      'Local rendering or external rendering',
      'Travel, display and docking needs',
      'Budget and support expectations',
    ],
    resources: [autodesk, nvidia, isv],
  },
  'rtx-5070-vs-5080': {
    group: 'Creator',
    image: '/products/raider-18-hx.webp',
    imageAlt: 'MSI gaming laptop for demanding creative workflows',
    readTime: '5 min',
    summary: 'Choose the GPU around your renderer, scene complexity and deadlines.',
    takeaways: [
      'Compare laptop GPUs with laptop GPUs.',
      'Confirm the exact VRAM configuration.',
      'Use representative rendering tests before paying for an upgrade.',
    ],
    sections: [
      [
        'First, define which GPUs you are comparing',
        'RTX 5070 and RTX 5080 names appear in desktop and laptop product families. Keep the form factor consistent when comparing them. For a laptop purchase, use the exact laptop GPU specification and system configuration. A desktop comparison does not establish the result for a laptop with a different power and cooling design.',
      ],
      [
        'Start with your renderer and scenes',
        'Confirm whether your rendering application supports the GPU features you need. Then look at your scene complexity, textures and output requirements. Available graphics memory can be an important constraint. Check the exact SKU and current manufacturer specifications rather than assuming that every product carrying a GPU name has an identical memory configuration.',
      ],
      [
        'Compare the complete laptop',
        'NVIDIA’s official comparison includes power ranges for laptop GPUs. The device manufacturer’s implementation matters, so a GPU label alone does not tell the whole story. Consider cooling, processor, system memory and the power profile used during testing. Compare results for your renderer rather than unrelated gaming frame rates.',
      ],
      [
        'When is the higher tier worth investigating?',
        'Consider the RTX 5080 option when larger scenes or frequent rendering make the additional cost relevant to your working day. Ask for a test with a representative project. If your workload is occasional, smaller or mainly CPU-based, an RTX 5070 configuration may be worth comparing before increasing the GPU budget. These are starting points for assessment, not guaranteed performance outcomes.',
      ],
      [
        'Make the upgrade earn its place',
        'Record render duration, memory use and the exact test conditions for each candidate. Weigh any measured improvement against price, portability, noise and support. Without comparable workload results, a confident percentage performance claim would be misleading.',
      ],
    ],
    checklist: [
      'Renderer and version',
      'Exact laptop or desktop GPU SKU',
      'Scene size and memory use',
      'Typical output and deadlines',
      'Comparable project-based test results',
    ],
    resources: [nvidia],
  },
  'workstation-vs-gaming-laptop': {
    group: 'Professional',
    image: '/products/dell-precision-7680-cutout.png',
    imageAlt: 'Professional mobile workstation',
    readTime: '4 min',
    summary:
      'Similar specifications can sit inside very different professional purchase decisions.',
    takeaways: [
      'Start with software and support requirements.',
      'Certification applies to specific tested combinations.',
      'Evaluate a gaming laptop against the same professional brief.',
    ],
    sections: [
      [
        'Define what “professional” means for your work',
        'A workstation purchase is often about more than peak speed. Your software, employer, clients or IT team may have requirements around supported hardware, drivers, service and the operating environment. A gaming laptop may still be a candidate, but it should be judged against that same set of requirements.',
      ],
      [
        'Check certification where it matters',
        'NVIDIA describes ISV certification as testing specific software, driver and hardware combinations against application developer criteria. Check the relevant list for your application and exact configuration. A workstation name is not a substitute for confirming what is actually certified or supported.',
      ],
      [
        'Evaluate the complete ownership experience',
        'Compare ports, displays, memory and storage options, security requirements and the service terms available in your location. Ask how a fault would be handled and what an interruption would mean for your work. These details can change the decision even when headline processor and graphics specifications look similar.',
      ],
      [
        'Use a representative project',
        'If certification is not a requirement, compare complete candidates using your software and typical project. Consider sustained work rather than a brief synthetic result. The most useful comparison is one that reflects how you will actually use the machine.',
      ],
    ],
    checklist: [
      'Application certification requirements',
      'Exact hardware and driver combination',
      'Typical project workload',
      'Upgrade and connectivity needs',
      'Support terms and downtime tolerance',
    ],
    resources: [isv, nvidia],
  },
  'how-much-ram': {
    group: 'Professional',
    image: '/products/thinkpad-x9-14.png',
    imageAlt: 'Professional laptop for everyday and specialist workloads',
    readTime: '4 min',
    summary: 'Your applications and project sizes tell you more than your profession alone.',
    takeaways: [
      'Measure a representative working session.',
      'Allow for the apps you run together.',
      'Confirm whether memory can be upgraded.',
    ],
    sections: [
      [
        'Start with the whole working session',
        'A browser, a video call, an open model and an editing application can share the same device. List what stays open together and use a representative project when assessing memory use. An empty desktop or a small demo file will not show the needs of your normal working day.',
      ],
      [
        'Use software guidance in context',
        'Publishers’ requirements are a starting point. Some applications provide different recommendations for different project sizes; Revit 2026 is one example. Check the current requirements for your exact application version, then consider the other software and background tasks you depend on.',
      ],
      [
        'Look for a real constraint',
        'Observe memory use during your typical workload, including demanding operations. Slow performance has more than one possible cause, so avoid assuming that additional RAM will solve a processor, storage or graphics limitation. A useful assessment connects a symptom to the resource that is actually constrained.',
      ],
      [
        'Plan before choosing the device',
        'Confirm whether the exact laptop supports memory upgrades, which configurations are available and what future projects you expect. Where memory cannot be upgraded, the purchase decision needs to account for the workload you intend to keep running. Balance that headroom with the rest of the system and your budget.',
      ],
    ],
    checklist: [
      'Applications used simultaneously',
      'Typical file and project sizes',
      'Observed memory pressure',
      'Expected workload growth',
      'Exact model’s memory upgrade options',
    ],
    resources: [autodesk],
  },
  'nas-or-cloud': {
    group: 'Business',
    image: '/products/x1-carbon-gen13.png',
    imageAlt: 'Business laptop used to access shared storage',
    readTime: '5 min',
    summary: 'Choose where data lives by planning access, responsibility and recovery together.',
    takeaways: [
      'Map office and remote access first.',
      'Storage, sync and backup have different jobs.',
      'Include ongoing administration and recovery testing.',
    ],
    sections: [
      [
        'Begin with people and data',
        'Who needs access, from where, and to which files? Map office users, remote workers, external collaborators and the size of your active data. Include permission needs, internet connectivity and any applicable business requirements. This defines the problem before a NAS model or cloud subscription enters the conversation.',
      ],
      [
        'Compare operating models',
        'A NAS brings local storage and administration into your environment. A cloud service introduces its own subscription, access and management model. The right choice depends on the exact products and deployment. Compare who owns updates, user access, capacity planning and day-to-day support rather than treating either option as maintenance-free.',
      ],
      [
        'Plan recovery as a separate requirement',
        'Keeping files in one location is not a complete recovery plan. Synology’s backup guidance recommends a 3-2-1 approach: three copies, two storage media and one copy off-site. Decide how much data you can afford to lose, how quickly operations must resume and how restores will be tested.',
      ],
      [
        'Consider a combined approach',
        'Local access and off-site protection can be complementary. A combined plan may suit some teams, but it adds decisions about synchronization, backup, permissions and responsibility. Be clear which copy is authoritative and what happens if a file is deleted, corrupted or unavailable.',
      ],
      [
        'Compare the cost of ownership',
        'Include equipment, disks, subscriptions, connectivity, backup, support and administration over the period you expect to use the solution. Present the access and recovery requirements alongside that cost. A smaller initial price is not, by itself, a complete business case.',
      ],
    ],
    checklist: [
      'Users, locations and permissions',
      'Current data volume and growth',
      'Acceptable downtime and data loss',
      'Backup destinations and restore tests',
      'Administration and ongoing costs',
    ],
    resources: [synology],
  },
  'server-for-20-employees': {
    group: 'Business',
    image: '/products/dell-precision-7680-cutout.png',
    imageAlt: 'Professional computer used to plan a business infrastructure workload',
    readTime: '5 min',
    summary: 'Twenty employees describes the team. The workloads define the server.',
    takeaways: [
      'List server roles and concurrent workloads.',
      'Treat operating-system minimums as installation requirements.',
      'Plan backup, power, support and licensing alongside hardware.',
    ],
    sections: [
      [
        'Headcount is only a starting point',
        'A company of twenty people might need shared files, business applications, virtual machines or no on-premises application server at all. Describe the services, how many users access each at once and the software publisher’s requirements. The hardware brief should follow that workload map.',
      ],
      [
        'Define the application environment',
        'Record operating systems, application versions, databases, storage needs and integrations. Microsoft’s Windows Server guidance distinguishes minimum hardware requirements from the resource needs of particular server roles. Being able to install the operating system does not establish suitable capacity for your business applications.',
      ],
      [
        'Plan availability and recovery',
        'Discuss acceptable downtime, backup, restore testing and power protection before choosing a chassis. Clarify what happens after a hardware failure and who will perform recovery. Include the support arrangements appropriate to the importance of the services.',
      ],
      [
        'Account for growth and operation',
        'Consider expected users, data and workload changes. Confirm compatibility, upgrade options, software licensing and who will maintain the environment. These decisions belong in the same brief as processor, memory and storage, rather than becoming surprises after purchase.',
      ],
      [
        'Build a specification you can defend',
        'Bring the workload list, concurrency estimate, existing network, recovery needs, budget and rollout timeline to an infrastructure consultation. A considered solution should explain why the resources are appropriate and which operational responsibilities remain with your team.',
      ],
    ],
    checklist: [
      'Server roles and applications',
      'Concurrent users and expected growth',
      'Storage and backup requirements',
      'Downtime and recovery objectives',
      'Licensing, maintenance and rollout plan',
    ],
    resources: [microsoft, synology],
  },
};
export const guides = originalArticles.map((a) => ({ ...a, ...details[a.slug] }));
