import type { PluginObj } from '@babel/core';

const sourceMapperPlugin = (): PluginObj => ({
  name: 'source-mapper-stub',
  visitor: {},
});

export default sourceMapperPlugin;
