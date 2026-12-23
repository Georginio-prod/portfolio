export interface CodeSnippet {
  title: string
  code: string
}

export const editorSnippets: CodeSnippet[] = [
  {
    title: 'profile.ts',
    code: `const developer = {
  name: 'Komla Eklou',
  city: 'Lomé, Togo',
  front: ['Vue', 'Nuxt', 'React'],
  web3: ['Solidity', 'Hardhat'],
  remote: true
}

await developer.build(yourIdea)`
  },
  {
    title: 'Escrow.sol',
    code: `contract Escrow {
  address public client;
  address public worker;

  function release() external {
    require(msg.sender == client);
    payable(worker).transfer(
      address(this).balance
    );
  }
}`
  },
  {
    title: 'Work.vue',
    code: `<script setup lang="ts">
const { projects } = useProjects()
</script>

<template>
  <ProjectCard
    v-for="project in projects"
    :key="project.id"
    :project="project"
  />
</template>`
  }
]

export const terminalSnippets: CodeSnippet[] = [
  {
    title: 'terminal',
    code: `$ pnpm typecheck
✓ No type errors
$ pnpm test
✓ All tests passed
$ pnpm build
✓ Build complete
$ git push
✓ Deployed`
  }
]
