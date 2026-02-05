import React, { useCallback, useRef, useState } from "react";
import * as Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { useAudioContext } from "../../context/AudioContext";
import Loader from "../Loader/Loader";
import Alert from "../Alert/Alert";

export function AvgAgentQualityScore() {

  const { callData, agentScore, selectedAudioFiles } = useAudioContext();
  //@ts-ignore
  const [chart, setChart] = useState(null);
  const chartRef = useRef<Highcharts.Chart | null>(null);
  const callback = useCallback(
    (HighchartsChart: React.SetStateAction<null>) => {
      setChart(HighchartsChart);
    },
    [agentScore.avgAgentQualityScore]
  );

  const options: Highcharts.Options = {
    chart: {
      type: "pie",
      height: "250px",
      //   plotBackgroundColor: null,
      plotBorderWidth: 0,
      plotShadow: false,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: `${((agentScore.avgAgentQualityScore * 5) / 100)?.toFixed(1)} /  5`,
      align: "center",
      verticalAlign: "middle",
      y: 60,
      style: {
        fontSize: "1.1em",
      },
    },
    tooltip: {
      pointFormat: "{point.percentage:.1f}%",
    },
    plotOptions: {
      pie: {
        dataLabels: {
          enabled: false,
          distance: -50,
          format: "<b>{point.percentage:.1f}%</b>",
        },
        startAngle: -90,
        endAngle: 90,
        center: ["50%", "75%"],
        size: "110%",
        
      },
    },
    series: [
      {
        type: "pie",
        name: "Average Score",
        innerSize: "50%",
        data: [
          {
            name: "Avg Agent Quality Score",
            y: agentScore.avgAgentQualityScore,
            color: "#3b82f6",
          },
          {
            name: "Remaining",
            y: 100 - agentScore.avgAgentQualityScore,
            color: "#e9ebed",
          },
        ],
      },
    ],
  };

  return (
    <div className="w-1/2 max-w-1/2 min-h-64 max-h-64 bg-white bordertext-gray-900 border border-gray-200 rounded-lg overflow-hidden">
      <div className="font-semibold text-gray-900 border-b p-2">
        <h2>{selectedAudioFiles.count == 1 ? "Agent Quality Score" : "Avg Agent Quality Score"}</h2>
      </div>
      <div
        className={`flex flex-col h-[84%] justify-center ${
          callData.isLoading || callData.isFalied ? "items-center" : ""
        }`}
      >
        {callData.isLoading ? (
          <Loader />
        ) : callData.isFalied ? (
          <Alert />
        ) : (
          <div className="h-[200px]">
            <HighchartsReact
              highcharts={Highcharts}
              options={options} 
              containerProps={{ style: { maxHeight: '200px' } }} 
              callback={callback}
              //@ts-ignore
              ref={chartRef}
            />
          </div>
        )}
      </div>
    </div>
  );
}
