import aio_pika
import json
from fastapi import FastAPI
from ..config.settings import RABBITMQ_URL, USER_ANALYSIS_QUEUE_NAME

# worker.py에서 사용할 수 있도록 export
ANALYSIS_QUEUE_NAME = USER_ANALYSIS_QUEUE_NAME


async def connect_to_rabbitmq(app: FastAPI):
    """FastAPI 시작 시 RabbitMQ 연결"""
    connection = await aio_pika.connect_robust(RABBITMQ_URL)
    channel = await connection.channel()
    
    # 작업 큐(Queue) 선언 (없으면 생성)
    queue = await channel.declare_queue(USER_ANALYSIS_QUEUE_NAME, durable=True) # durable=True: 재시작해도 큐 유지
    
    app.state.rabbitmq_connection = connection
    app.state.rabbitmq_channel = channel
    app.state.rabbitmq_queue = queue

async def close_rabbitmq_connection(app: FastAPI):
    """FastAPI 종료 시 RabbitMQ 연결 해제"""
    if hasattr(app.state, 'rabbitmq_channel') and app.state.rabbitmq_channel:
        await app.state.rabbitmq_channel.close()
    if hasattr(app.state, 'rabbitmq_connection') and app.state.rabbitmq_connection:
        await app.state.rabbitmq_connection.close()

async def publish_analysis_job(channel: aio_pika.Channel, job_data: dict):
    """분석 작업을 RabbitMQ 큐에 발행"""
    message_body = json.dumps(job_data, ensure_ascii=False).encode('utf-8')
    
    await channel.default_exchange.publish(
        aio_pika.Message(
            body=message_body,
            delivery_mode=aio_pika.DeliveryMode.PERSISTENT # PERSISTENT: 재시작해도 메시지 유지
        ),
        routing_key=USER_ANALYSIS_QUEUE_NAME
    )
    print(f"--- [MQ] 작업 발행 완료: {job_data.get('username')} ---")