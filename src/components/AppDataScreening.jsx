import { useRef, React,useEffect } from 'react'
import './AppDataScreening.css'
import '@/assets/css/reset.css'
import * as echarts from 'echarts';
import { debounce } from '@/utils/debounce'; // 引入lodash的debounce函数
export default function AppDataScreening() {
    const echartsRef = useRef(null);
    const chartInstance = useRef(null); // 新增ref保存图表实例
    const resizeHandler = useRef(null); // 新增ref保存resize回调


    useEffect(() => {
        if (!echartsRef.current) return;
        
        // 初始化图表
        chartInstance.current = echarts.init(echartsRef.current);
        const option = {
            title: {
              text: '数据统计'
            },
            tooltip: {
              trigger: 'axis'
            },
            legend: {
              data: ['订单', '销售额', '注册人数', '管理员人数', 'Search Engine']
            },
            grid: {
              left: '3%',
              right: '4%',
              bottom: '3%',
              containLabel: true
            },
            toolbox: {
              feature: {
                saveAsImage: {}
              }
            },
            xAxis: {
              type: 'category',
              boundaryGap: false,
              data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
            },
            yAxis: {
              type: 'value'
            },
            series: [
              {
                name: '订单',
                type: 'line',
                 
                data: [120, 132, 101, 134, 90, 230, 210]
              },
              {
                name: '销售额',
                type: 'line',
                 
                data: [220, 182, 191, 234, 290, 330, 310]
              },
              {
                name: '注册人数',
                type: 'line',
                 
                data: [150, 232, 201, 154, 190, 330, 410]
              },
              {
                name: '管理员人数',
                type: 'line',
                 
                data: [320, 332, 301, 334, 390, 330, 320]
              }
            ]
          };
        chartInstance.current.setOption(option);
        resizeHandler.current = debounce(() => {
            chartInstance.current.resize();
        }, 300);
        window.addEventListener('resize', resizeHandler.current);

        // 清理函数
        return () => {
            window.removeEventListener('resize', resizeHandler.current);
            chartInstance.current.dispose();
        };
    }, []); 
    return (
        <>
            <div className="main">
            <div 
                    className="echarstscontainer" 
                    ref={echartsRef}
                    style={{ width: '100%', height: '400px' }} // 添加固定尺寸
                />
            </div>
        </>
    )
}