import * as React from 'react';
import * as ReactDOM from 'react-dom';

import VirtualList, {ItemStyle} from '../src';
import './demo.css';

const allStickyIndices = [0, 5, 8, 15, 30, 50, 100, 200];

interface State {
  itemCount: number;
}

class StickyHeaders extends React.Component<{}, State> {
  state: State = {
    itemCount: 1000,
  };

  renderItem = ({style, index}: {style: ItemStyle; index: number}) => {
    const itemStyle = allStickyIndices.includes(index)
      ? {
          ...style,
          backgroundColor: '#EEE',
        }
      : style;

    return (
      <div className="Row" style={itemStyle} key={index}>
        Row #{index}
      </div>
    );
  };

  handleItemCountChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    this.setState({itemCount: Number(e.target.value)});
  };

  render() {
    const {itemCount} = this.state;

    // Filter sticky indices to only include valid ones for the current itemCount.
    // Out-of-bounds indices are silently dropped by VirtualList, but filtering
    // here lets us reflect the active set in the UI.
    const stickyIndices = allStickyIndices.filter((i) => i < itemCount);

    return (
      <div className="Root">
        <div style={{marginBottom: 8}}>
          <label>
            Item count:{' '}
            <select value={itemCount} onChange={this.handleItemCountChange}>
              <option value={1000}>1000</option>
              <option value={100}>100</option>
              <option value={20}>20</option>
              <option value={6}>6 (drops sticky 8, 15, ...)</option>
            </select>
          </label>
          <span style={{marginLeft: 12}}>
            Active sticky indices: [{stickyIndices.join(', ')}]
          </span>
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
