// Prevod listova čiji je tekst upisan pravo u JSX (testovi, dio matematike, slikovne bojanke): prolazi kroz elemente
// i mijenja tekst po tabeli iz src/i18n/subjectText/. Komponente tih listova ne smiju koristiti hookove, jer se ovdje pozivaju kao funkcije.
import { Children, cloneElement, createElement, isValidElement, type FunctionComponent, type ReactNode } from 'react';
import { translateSheetText, treeKey, type SheetTranslation } from '../i18n/subjectText/types';

type Props = Record<string, unknown> & { children?: ReactNode };

function walk(node: ReactNode, text: (s: string) => string): ReactNode {
  if (typeof node === 'string') return text(node);
  if (Array.isArray(node)) return node.map((child: ReactNode) => walk(child, text));
  if (!isValidElement<Props>(node)) return node;
  if (typeof node.type === 'function') {
    const inner = walk((node.type as FunctionComponent<Props>)(node.props) as ReactNode, text);
    return isValidElement(inner) ? cloneElement(inner, { key: node.key }) : inner;
  }
  const { children, ...props } = node.props;
  if (typeof props.alt === 'string') props.alt = text(props.alt);
  // Djeca idu kao zasebni argumenti: statična su, pa React ne traži `key`.
  const list = Array.isArray(children) ? (children as ReactNode[]) : children === undefined ? [] : [children];
  return createElement(node.type, { ...props, key: node.key }, ...list.map((child) => walk(child, text)));
}

export const translateTree = (nodes: ReactNode[], translation: SheetTranslation): ReactNode[] =>
  nodes.map((node) => walk(node, (s) => translateSheetText(s, translation)));

// Svi tekstovi lista kao ključevi tabele; za provjeru da nešto nije ostalo neprevedeno.
export function treeTexts(nodes: ReactNode[]): string[] {
  const found = new Set<string>();
  Children.forEach(nodes, (node) => {
    walk(node, (s) => {
      if (/\p{L}{2,}/u.test(s)) found.add(treeKey(s));
      return s;
    });
  });
  return [...found];
}
