import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { useAudioContext } from '../../context/AudioContext';
import Loader from '../Loader/Loader';
import Alert from '../Alert/Alert';


const BarChart: React.FC = () => {
    const { callData, agentScore, selectedAudioFiles } = useAudioContext();
    const data = [
      parseFloat(agentScore.communication_percentage.toFixed(2)),
      parseFloat(agentScore.rapport_building_percentage.toFixed(2)),
      parseFloat(agentScore.greeting_percentage.toFixed(2)),
      parseFloat(agentScore.resolution_approach_percentage.toFixed(2))
    ];

  
    const categories = ['Communication','Rapport Building', 'Greeting', 'Resolution'];
  const options: Highcharts.Options = {
    chart: {
      type: 'bar'
    },
    credits: {
        enabled: false,
      },
    legend: {
        enabled: false // This will disable the legend
      },
    title: {
      text: ''
    },
    xAxis: {
      categories: categories,
      title: {
        text: null
      }
    },
    yAxis: {
  
      enabled: false,
      title: {
        text: null
      }
    },
    plotOptions: {
      bar: {
        borderRadius: '50%',
        dataLabels: {
            enabled: true,
            formatter: function() {
                return this.y?.toFixed(2) + '%'; // This will append '%' to the data label
            }
        },
        groupPadding: 0.1
      }
    },
    series: [
      {
        type: 'bar',
        name: '',
        data: data,
        color: '#3b82f6'
      }
    ]
  };

  return (
    <div className="w-1/2 max-w-1/2 min-h-64 max-h-64 bg-white bordertext-gray-900 border border-gray-200 rounded-lg overflow-hidden">
    <div className="font-semibold text-gray-900 border-b p-2">
      <h2>{selectedAudioFiles.count == 1 ? "Agent Quality Score Factors" : "Avg Agent Quality Score Factors"}</h2>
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
       
            <HighchartsReact 
                highcharts={Highcharts} 
                options={options} /> 
       )} 
    </div>
  </div>
  )
  
  
  

};

export default BarChart;
