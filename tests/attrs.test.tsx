import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import Listy from '@rc-component/listy';

const ITEMS = [{ id: 1 }, { id: 2 }];

describe('Listy native attributes', () => {
  describe.each([
    ['virtual', true],
    ['raw', false],
  ])('%s list', (_, virtual) => {
    const renderListy = (props: Record<string, any> = {}) =>
      render(
        <Listy
          items={ITEMS}
          rowKey="id"
          height={100}
          itemHeight={20}
          virtual={virtual}
          itemRender={(item) => <span>{item.id}</span>}
          {...props}
        />,
      );

    const getRoot = (container: HTMLElement) =>
      container.querySelector<HTMLElement>('.rc-listy')!;

    it('forwards data-*, aria-*, role, id and other attributes to root', () => {
      const { container } = renderListy({
        'data-testid': 'listy',
        'aria-label': 'my list',
        role: 'list',
        id: 'listy-id',
        title: 'listy-title',
        tabIndex: 0,
      });
      const root = getRoot(container);

      expect(root).toHaveAttribute('data-testid', 'listy');
      expect(root).toHaveAttribute('aria-label', 'my list');
      expect(root).toHaveAttribute('role', 'list');
      expect(root).toHaveAttribute('id', 'listy-id');
      expect(root).toHaveAttribute('title', 'listy-title');
      expect(root).toHaveAttribute('tabindex', '0');
    });

    it('forwards event handlers to root', () => {
      const onClick = jest.fn();
      const onKeyDown = jest.fn();
      const { container } = renderListy({ onClick, onKeyDown });
      const root = getRoot(container);

      fireEvent.click(root);
      fireEvent.keyDown(root, { key: 'Enter' });

      expect(onClick).toHaveBeenCalledTimes(1);
      expect(onKeyDown).toHaveBeenCalledTimes(1);
    });

    it('merges className and style with semantic root', () => {
      const { container } = renderListy({
        className: 'my-class',
        style: { color: 'rgb(1, 2, 3)', background: 'rgb(0, 0, 0)' },
        classNames: { root: 'semantic-root' },
        styles: { root: { background: 'rgb(4, 5, 6)' } },
      });
      const root = getRoot(container);

      expect(root).toHaveClass('my-class', 'semantic-root');
      expect(root).toHaveStyle({
        color: 'rgb(1, 2, 3)',
        background: 'rgb(4, 5, 6)',
      });
    });

    it('keeps listy-controlled attributes over native ones', () => {
      const { container } = renderListy({ direction: 'rtl' });
      const root = getRoot(container);

      expect(root).toHaveAttribute('dir', 'rtl');
      expect(root).toHaveClass('rc-listy-rtl');
    });
  });
});
