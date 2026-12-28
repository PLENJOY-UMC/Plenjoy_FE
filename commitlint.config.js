// 형식: 타입: 제목 (#이슈번호)   예) feat: 로그인 페이지 구현 (#12)
export default {
  extends: ['@commitlint/config-conventional'],
  plugins: [
    {
      rules: {
        'issue-number': ({ header }) => [
          / \(#\d+\)$/.test(header ?? ''),
          '제목 끝에 이슈번호가 필요합니다. 예) feat: 로그인 페이지 구현 (#12)',
        ],
      },
    },
  ],
  rules: {
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'refactor', 'style', 'chore', 'docs', 'test', 'revert'],
    ],
    'scope-empty': [2, 'always'],
    'subject-case': [0],
    'issue-number': [2, 'always'],
  },
}
