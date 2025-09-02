import './scatter.css'
import Plot from 'react-plotly.js';

import { useState } from 'react'
import { useRef } from "react";
import { useDrag } from "../useDrag";

export default function Scatter() {
  let scatterData = [
    [40, 74],
    [40, 66],
    [45, 75],
    [45, 83],
    [50, 70],
    [45, 76],
    [40, 88],
    [50, 97],
    [50, 90],
    [45, 81],
    [40, 71],
    [50, 51],
    [53.409, 79],
    [36.591, 76],
    [45, 91],
    [45, 55],
    [45, 81],
    [45, 97],
    [45, 80],
    [45, 85],
  ]

  let x = scatterData.map((item) => { return item[0] })
  let y = scatterData.map((item) => { return item[1] })

  let [selectedPoint, setSelectedPoint] = useState({ x: -1, y: -1, run: -1 })


  const draggableRef = useRef(null);

  const { position, handleMouseDown } = useDrag({
    ref: draggableRef
  });

  function pickHex(color1, color2, weight) {
    let p = weight;
    let w = p * 2 - 1;
    let w1 = (w / 1 + 1) / 2;
    let w2 = 1 - w1;
    let rgb = [Math.round(color1[0] * w1 + color2[0] * w2),
    Math.round(color1[1] * w1 + color2[1] * w2),
    Math.round(color1[2] * w1 + color2[2] * w2)];
    return rgb;
  }

  function GetBleederColor(value) {
    const gradient = [
      [0, [0, 0, 255] ],
      [49.24, [0, 255, 0]],
      [100, [255, 0, 0]]
    ];

    let colorRange = [0, 1]
    if (value >= 50)
      colorRange = [1, 2]

    let firstcolor = gradient[colorRange[0]][1];
    let secondcolor = gradient[colorRange[1]][1];
    let firstcolor_x = 100 * (gradient[colorRange[0]][0] / 100);
    let secondcolor_x = 100 * (gradient[colorRange[1]][0] / 100) - firstcolor_x;
    let slider_x = 100 * (value / 100) - firstcolor_x;
    let ratio = slider_x / secondcolor_x;

    let result = pickHex(secondcolor, firstcolor, ratio);
    return 'rgb(' + result.join() + ')'
  }


  const colors = scatterData.map((item, index) => { return GetBleederColor(((index + 1) / scatterData.length) * 100) })

  let trace1 = {
    x: x,
    y: y,
    mode: 'markers',
    type: 'scatter',
    text: ['A-1', 'A-2', 'A-3', 'A-4', 'A-5'],
    marker: { size: 12, color: colors, symbol: 'circle' },
    hoverinfo: 'none',
  };


  const graphData = [trace1];

  let layoutData = {
    title: {
      text: 'Scatterplot',
    },

    width: 720, height: 720,
    showlegend: false,
    xaxis: {
      fixedrange: true,
      title: {
        text: 'A:time (min.)',
      }
    },
    yaxis: {
      fixedrange: true,
      title: {
        text: 'R1:Conversion (%)',
      }
    }
  }

  let [layout, setLayout] = useState(layoutData)

  function OnClick(data) {
    let run = 0;
    for (; run < scatterData.length; run++)
    {
      if (scatterData[run][0] == data.points[0].x && scatterData[run][1] == data.points[0].y)
        break;
    }

    const selectedPoint = {
      x: data.points[0].x,
      y: data.points[0].y,
      run: run + 1
    }

    setSelectedPoint(selectedPoint)

    setLayout({
      ...layout, shapes: [
        {
          type: 'circle',
          xref: 'x',
          yref: 'y',
          x0: data.points[0].x - 0.3,
          y0: data.points[0].y - 0.9,
          x1: data.points[0].x + 0.3,
          y1: data.points[0].y + 0.9,
          line: {
            color: 'rgb(0, 0, 0)',
            width: 3
          }
        }
      ]
    })
  }

  return (
    <div className='container'>
      <Plot
        data={graphData}
        layout={layout}
        onClick={OnClick}
      />
      <div className="App">
        <div
          className="draggable"
          ref={draggableRef}
          style={{
            top: position.y,
            left: position.x
          }}
        >
          <div className="draggable-panel" onMouseDown={handleMouseDown}>
            <p className='legend-data'>Correlation: 0.072</p>
            <p className='legend-data'></p>
            <p className='legend-data'>Color by Run<span>  </span></p>
            <p className='legend-data'>{selectedPoint.x == -1? "" : `X: ${selectedPoint.x}`}</p>
            <p className='legend-data'>{selectedPoint.y == -1? "" : `Y: ${selectedPoint.y}`}</p>
            <p className='legend-data'>{selectedPoint.run == -1? "" : `Run: ${selectedPoint.run}`}</p>
          </div>
        </div>
      </div>
    </div>
  )
} 
