import './contour.css'
import Plot from 'react-plotly.js';

import { useState } from 'react'
import { useRef } from "react";
import { useDrag } from "../useDrag";
import ContourData from './ContourData';


export default function Contour()
{
    const draggableRef = useRef(null);

    const { position, handleMouseDown } = useDrag({
      ref: draggableRef
    });


    let graphData = [ {
        z: ContourData(),
        x: [-9, -6, -5 , -3, -1],
        y: [0, 1, 4, 5, 7],
        type: 'contour',
        contours: {
          coloring: 'heatmap'
        },
        //hoverinfo: 'none',
        //showlegend: false,
        //showscale: false
      }];

      var layout = {
        width: 720, height: 720,
      };

      return (
        <div className='dx-contour-graph-container'>
          <Plot
            data={graphData}
            layout={layout}
            //onClick={OnClick}
          />
          <div className="App">
            <div
              className="dx-contour-graph-draggable"
              ref={draggableRef}
              style={{
                top: position.y,
                left: position.x
              }}
            >
              <div className="dx-contour-graph-draggable-panel" onMouseDown={handleMouseDown}>
                <p className='dx-legend-data'>Factor Coding: Actual</p>
                <p className='dx-legend-data'><strong>Response: Conversion(%)</strong></p>

              </div>
            </div>
          </div>
        </div>
      )
} 