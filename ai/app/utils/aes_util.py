import base64
from Crypto.Cipher import AES
from Crypto.Random import get_random_bytes
from app.config.settings import AES_PRIVATE_KEY

ALGO = "AES"
TRANSFORMATION = "AES/GCM/NoPadding"
GCM_TAG_LENGTH = 16  # 128 bits = 16 bytes
IV_LENGTH = 12       # 12 bytes

try:
  # .env에서 읽어온 Base64 키 디코딩
  key_bytes = base64.b64decode(AES_PRIVATE_KEY)
except Exception as e:
  print(f"AES_PRIVATE_KEY 로드 실패: {e} (.env 파일을 확인하세요)")
  key_bytes = None

def encrypt(plaintext: str) -> str:
  """
  Java AesUtil.encrypt와 호환되는 암호화
  """
  if not key_bytes:
    raise ValueError("AES 키가 로드되지 않았습니다.")

  iv = get_random_bytes(IV_LENGTH)

  cipher = AES.new(key_bytes, AES.MODE_GCM, nonce=iv)
  ciphertext, tag = cipher.encrypt_and_digest(plaintext.encode("utf-8"))

  iv_cipher_tag = iv + ciphertext + tag

  return base64.b64encode(iv_cipher_tag).decode("utf-8")

def decrypt(base64_iv_cipher: str) -> str:
  """
  Java AesUtil.decrypt와 호환되는 복호화
  """
  if not key_bytes:
    raise ValueError("AES 키가 로드되지 않았습니다.")

  iv_cipher_tag = base64.b64decode(base64_iv_cipher)

  # 1. IV 분리
  iv = iv_cipher_tag[:IV_LENGTH]

  # 2. Ciphertext와 Tag 분리
  # Tag는 GCM_TAG_LENGTH (16 bytes)로 고정됨
  ciphertext = iv_cipher_tag[IV_LENGTH:-GCM_TAG_LENGTH]
  tag = iv_cipher_tag[-GCM_TAG_LENGTH:]

  # 3. 복호화 및 검증
  cipher = AES.new(key_bytes, AES.MODE_GCM, nonce=iv)
  plain_bytes = cipher.decrypt_and_verify(ciphertext, tag)

  return plain_bytes.decode("utf-8")
