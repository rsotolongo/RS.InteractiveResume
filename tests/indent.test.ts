import { describe, expect, it } from 'vitest'
import { reindent } from '../src/services/indent'

const flat = (...lines: string[]) => lines.join('\n')

describe('reindent', () => {
  it('reindent_unknownExtension_returnsContentUnchanged', () => {
    const content = flat('a', 'b')
    expect(reindent('notes.txt', content)).toBe(content)
  })

  it('reindent_phpClass_indentsByBlockDepth', () => {
    const source = flat(
      '<?php',
      '',
      'class A',
      '{',
      '/**',
      '* Doc.',
      '*/',
      'public function run(): void',
      '{',
      'if ($x) {',
      'return;',
      '} else {',
      'foo();',
      '}',
      '}',
      '}',
    )
    expect(reindent('A.php', source)).toBe(
      flat(
        '<?php',
        '',
        'class A',
        '{',
        '    /**',
        '     * Doc.',
        '     */',
        '    public function run(): void',
        '    {',
        '        if ($x) {',
        '            return;',
        '        } else {',
        '            foo();',
        '        }',
        '    }',
        '}',
      ),
    )
  })

  it('reindent_phpMethodChain_indentsContinuationLines', () => {
    const source = flat('$a = $b', '->one()', '->two(function () {', 'run();', '});', '$c = 1;')
    expect(reindent('a.php', source)).toBe(
      flat(
        '$a = $b',
        '    ->one()',
        '    ->two(function () {',
        '        run();',
        '    });',
        '$c = 1;',
      ),
    )
  })

  it('reindent_json_ignoresBracketsInsideStrings', () => {
    const source = flat('{', '"a": "}{",', '"b": [', '1', ']', '}')
    expect(reindent('data.json', source)).toBe(
      flat('{', '  "a": "}{",', '  "b": [', '    1', '  ]', '}'),
    )
  })

  it('reindent_composerJson_usesFourSpaces', () => {
    expect(reindent('composer.json', flat('{', '"name": "a"', '}'))).toBe(
      flat('{', '    "name": "a"', '}'),
    )
  })

  it('reindent_xml_indentsNestedElementsAndKeepsSelfClosingFlat', () => {
    const source = flat(
      '<?xml version="1.0"?>',
      '<root>',
      '<a>',
      '<b />',
      '</a>',
      '<c>text</c>',
      '</root>',
    )
    expect(reindent('data.xml', source)).toBe(
      flat(
        '<?xml version="1.0"?>',
        '<root>',
        '  <a>',
        '    <b />',
        '  </a>',
        '  <c>text</c>',
        '</root>',
      ),
    )
  })

  it('reindent_vue_keepsScriptFlushAndIndentsTemplate', () => {
    const source = flat(
      '<script setup>',
      'if (a) {',
      'b()',
      '}',
      '</script>',
      '<template>',
      '<p>',
      'x',
      '</p>',
      '</template>',
    )
    expect(reindent('A.vue', source)).toBe(
      flat(
        '<script setup>',
        'if (a) {',
        '  b()',
        '}',
        '</script>',
        '<template>',
        '  <p>',
        '    x',
        '  </p>',
        '</template>',
      ),
    )
  })

  it('reindent_csharpPreprocessorLine_staysAtColumnZero', () => {
    const source = flat('class A', '{', '#nullable disable', 'int x;', '}')
    expect(reindent('A.cs', source)).toBe(
      flat('class A', '{', '#nullable disable', '    int x;', '}'),
    )
  })

  it('reindent_alreadyIndentedContent_isStable', () => {
    const indented = flat('{', '    "a": [', '        1', '    ]', '}')
    const once = reindent('data.json', indented)
    expect(reindent('data.json', once)).toBe(once)
  })

  it('reindent_blankLines_areKeptEmpty', () => {
    expect(reindent('a.js', flat('{', '', '   ', 'x', '}'))).toBe(flat('{', '', '', '  x', '}'))
  })

  it('reindent_pascalUnit_indentsSectionsClassesAndRoutines', () => {
    const source = flat(
      'unit uA;',
      '{$mode objfpc}{$H+}',
      'interface',
      'uses',
      'Classes, SysUtils,',
      'uB;',
      'type',
      'TA = class(TObject)',
      'private',
      'FX: Integer;',
      'public',
      'procedure Run;',
      'end;',
      'implementation',
      'const',
      'Limit = 3;',
      'procedure TA.Run;',
      'var',
      'I: Integer;',
      'begin',
      'for I := 0 to Limit do',
      'begin',
      'Inc(FX);',
      'end;',
      'end;',
      'end.',
    )
    expect(reindent('uA.pas', source)).toBe(
      flat(
        'unit uA;',
        '{$mode objfpc}{$H+}',
        'interface',
        'uses',
        '  Classes, SysUtils,',
        '  uB;',
        'type',
        '  TA = class(TObject)',
        '  private',
        '    FX: Integer;',
        '  public',
        '    procedure Run;',
        '  end;',
        'implementation',
        'const',
        '  Limit = 3;',
        'procedure TA.Run;',
        'var',
        '  I: Integer;',
        'begin',
        '  for I := 0 to Limit do',
        '  begin',
        '    Inc(FX);',
        '  end;',
        'end;',
        'end.',
      ),
    )
  })

  it('reindent_pascalStatements_indentsBranchesTryAndContinuations', () => {
    const source = flat(
      'procedure P;',
      'begin',
      'if A then',
      'B',
      'else',
      'C;',
      'if D then',
      'begin',
      'E;',
      'end',
      'else',
      'begin',
      'F;',
      'end;',
      'try',
      'case X of',
      '1: G;',
      '2:',
      'begin',
      'H;',
      'end;',
      'else',
      'I;',
      'end;',
      'finally',
      'J(1,',
      '2);',
      'end;',
      'Result := K +',
      'L;',
      'end;',
    )
    expect(reindent('p.pas', source)).toBe(
      flat(
        'procedure P;',
        'begin',
        '  if A then',
        '    B',
        '  else',
        '    C;',
        '  if D then',
        '  begin',
        '    E;',
        '  end',
        '  else',
        '  begin',
        '    F;',
        '  end;',
        '  try',
        '    case X of',
        '      1: G;',
        '      2:',
        '      begin',
        '        H;',
        '      end;',
        '    else',
        '      I;',
        '    end;',
        '  finally',
        '    J(1,',
        '      2);',
        '  end;',
        '  Result := K +',
        '    L;',
        'end;',
      ),
    )
  })

  it('reindent_pascalCommentsAndStrings_doNotChangeStructure', () => {
    const source = flat('begin', "S := 'begin end';", '{ end', 'end }', '// end', 'X;', 'end.')
    expect(reindent('a.pas', source)).toBe(
      flat('begin', "  S := 'begin end';", '  { end', '   end }', '  // end', '  X;', 'end.'),
    )
  })
})
