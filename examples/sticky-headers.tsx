import * as React from 'react';
import * as ReactDOM from 'react-dom';

import VirtualList, {ItemStyle} from '../src';
import './demo.css';

// Intentionally includes indices that may exceed itemCount to demonstrate
// safe filtering behaviour when itemCount changes dynamically.
const stickyIndices = [0, 5, 8, 15, 30, 50, 100, 200];

interface State {
  itemCount: number;
}

class StickyHeaders extends React.Component<{}, State> {
  state: State = {itemCount: 1000};

  renderItem = ({style, index}: {style: ItemStyle; index: number}) => {
    // Only highlight items that are actually sticky within the current itemCount.
    const validSticky = stickyIndices.filter(
      i => i >= 0 && i < this.state.itemCount,
    );
    const isSticky = validSticky.includes(index);
    const itemStyle: React.CSSProperties = isSticky
      ? {
          ...style,
          backgroundColor: '#EEE',
          fontWeight: 'bold',
        }
      : style;

    return (
      <div className="Row" style={itemStyle} key={index}>
        Row #{index}
        {isSticky && <span style={{float: 'right', color: '#888'}}>sticky</span>}
      </div>
    );
  };

  setItemCount = (count: number) => {
    this.setState({itemCount: count});
  };

  render() {
    const {itemCount} = this.state;
    // Pre-filter to show only valid sticky indices in the UI
    const visibleSticky = stickyIndices.filter(i => i >= 0 && i < itemCount);

    return (
      <div className="Root">
        <div style={{marginBottom: 12}}>
          <strong>itemCount:</strong>{' '}
          {[50, 100, 200, 1000].map(n => (
            <button
              key={n}
              onClick={() => this.setItemCount(n)}
              style={{
                marginRight: 4,
                fontWeight: itemCount === n ? 'bold' : 'normal',
              }}
            >
              {n}
            </button>
          ))}
          <div style={{fontSize: 12, color: '#666', marginTop: 4}}>
            Active sticky indices: [{visibleSticky.join(', ')}]
            {stickyIndices.filter(i => i >= itemCount).length > 0 && (
              <span style={{color: 'red'}}>
                {' '}(filtered out:{' '}
                {stickyIndices.filter(i => i >= itemCount).join(', ')})
              </span>
            )}
          </div>
        </div>
        <VirtualList
          width="auto"
          height={400}
          itemCount={itemCount}
          renderItem={this.renderItem}
          itemSize={50}
          className="VirtualList"
          stickyIndices={stickyIndices}
        />
      </div>
    );
  }
}

ReactDOM.render(<StickyHeaders />, document.querySelector('#app'));
