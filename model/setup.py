from setuptools import setup, find_packages

setup(
    name="eye_preference_model",
    version="0.1.0",
    packages=find_packages(where="src"),
    package_dir={"": "src"},
    install_requires=[
        "torch>=2.1.0",
        "torchvision>=0.16.0",
        "fastapi>=0.104.1",
        "uvicorn>=0.24.0",
        "pandas>=1.4.0",
        "numpy>=1.24.0",
        "scikit-learn>=1.3.2",
    ],
    python_requires=">=3.8",
)
