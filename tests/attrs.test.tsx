import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Listy from '@rc-component/listy';

const ITEMS = [{ id: 1 }, { id: 2 }];

describe.each([
  ['virtual', true],
  ['raw', false],
])('Listy native attributes (%s)', (_, virtual) => {
  const renderListy = (props: Record<string, any> = {}) =>
    render(
      <Listy
        items={ITEMS}
        rowKey="id"
        height={100}
        itemHeight={20}
        virtual={virtual}
        itemRender={(item) => <span>{item.id}</span>}
        data-testid="listy"
        {...props}
      />,
    );

  it('accepts native attributes and events like a div', () => {
    const onClick = jest.fn();
    renderListy({ id: 'my-list', 'aria-label': 'My list', onClick });

    const list = screen.getByTestId('listy');
    expect(list).toHaveAttribute('id', 'my-list');
    expect(list).toHaveAttribute('aria-label', 'My list');

    fireEvent.click(list);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('applies className and style together with semantic root', () => {
    renderListy({
      className: 'my-class',
      style: { color: 'rgb(1, 2, 3)', background: 'rgb(0, 0, 0)' },
      classNames: { root: 'semantic-root' },
      styles: { root: { background: 'rgb(4, 5, 6)' } },
    });

    const list = screen.getByTestId('listy');
    expect(list).toHaveClass('my-class', 'semantic-root');
    expect(list).toHaveStyle({
      color: 'rgb(1, 2, 3)',
      background: 'rgb(4, 5, 6)',
    });
  });

  it('still renders items when dangerouslySetInnerHTML is passed', () => {
    renderListy({ dangerouslySetInnerHTML: { __html: '<b>injected</b>' } });

    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.queryByText('injected')).not.toBeInTheDocument();
  });
});
