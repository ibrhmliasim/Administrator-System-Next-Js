# File Tree: sekkeishonextjs

```
├── app
│   ├── users
│   │   ├── [userId]
│   │   │   └── edit
│   │   │       └── page.tsx
│   │   ├── edit
│   │   │   └── page.tsx
│   │   ├── register
│   │   │   └── page.tsx
│   │   └── search
│   │       └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components
│   ├── shared
│   │   ├── CustomToast.tsx
│   │   ├── FieldErrorWrapper.tsx
│   │   └── Pagination.tsx
│   └── users
│       ├── containers
│       │   ├── EditPage.tsx
│       │   ├── RegisterPage.tsx
│       │   └── SearchPage.tsx
│       └── ui
│           ├── BelongsField.tsx
│           ├── FormFields.tsx
│           ├── SearchPanel.tsx
│           └── TablePanel.tsx
├── hooks
│   ├── shared
│   │   └── usePagination.ts
│   └── users
│       ├── useUserEdit.ts
│       ├── useUserRegister.ts
│       └── useUserSearch.ts
├── public
├── types
│   ├── shared
│   │   └── sharedTypes.ts
│   └── users
│       ├── userApiTypes.ts
│       ├── userComponentTypes.ts
│       └── userDomainTypes.ts
├── utils
│   ├── api
│   │   ├── apiClient.ts
│   │   ├── errorNormalizer.ts
│   │   └── userApi.ts
│   ├── config
│   │   └── api.ts
│   ├── constants
│   │   ├── genders.ts
│   │   └── prefectures.ts
│   └── mappers
│       └── userSearchMapper.ts
├── .gitignore
├── FileTree.md
├── README.md
├── eslint.config.mjs
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```
