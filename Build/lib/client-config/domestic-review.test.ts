import { describe, it } from 'mocha';
import { expect } from 'earl';
import { HostnameTrie } from 'hntrie';
import { domesticConflicts } from './domestic-review';

describe('domestic policy overlap review', () => {
  it('distinguishes exact hosts from suffixes in both directions and reports pattern witnesses', () => {
    const china = new HostnameTrie<string>();
    china.add('.example.cn', '.example.cn').add('one.service.test', 'one.service.test');
    const conflicts = domesticConflicts(china, [
      'DOMAIN,api.example.cn', 'DOMAIN,notexample.cn', 'DOMAIN,child.one.service.test',
      'DOMAIN,service.test', 'DOMAIN-SUFFIX,service.test', 'DOMAIN-WILDCARD,*.service.test',
      'DOMAIN-KEYWORD,example', 'DOMAIN-SUFFIX,example.cn'
    ]);
    expect([...conflicts].sort()).toEqual([
      '.example.cn\tDOMAIN,api.example.cn',
      '.example.cn\tDOMAIN-KEYWORD,example',
      '.example.cn\tDOMAIN-SUFFIX,example.cn',
      'one.service.test\tDOMAIN-SUFFIX,service.test',
      'one.service.test\tDOMAIN-WILDCARD,*.service.test'
    ]);
  });
});
