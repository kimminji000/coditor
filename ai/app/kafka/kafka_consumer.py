from aiokafka import AIOKafkaConsumer
from json import loads


async def consume():
    consumer = AIOKafkaConsumer(
        "idea",  # Kafka 토픽 이름
        bootstrap_servers="localhost:9092",  # Kafka 브로커 주소
        group_id="fastapi-consumer-group",  # 그룹 ID (같은 그룹은 메시지를 공유)
        value_deserializer=lambda v: loads(v.decode("utf-8")),  # JSON 변환
    )

    await consumer.start()
    print("[Kafka] Consumer started, " "listening to 'idea' topic...")

    try:
        async for message in consumer:
            print(f"[Kafka] Received message: {message.value}")
    finally:
        await consumer.stop()
