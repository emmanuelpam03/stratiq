import stratiq_worker


def test_worker_module_loads() -> None:
    assert callable(stratiq_worker.main)
