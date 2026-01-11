package MyThread;

public class DepositsAndWithdrawals {
	int balance = 200;

	public synchronized void withdrawal(int sum) {
		while (balance - sum < 0) {
			try {
				wait();
			} catch (InterruptedException e) {
				e.printStackTrace();
			}
		}
		balance -= sum;
		System.out.println(
				Thread.currentThread().getName() + " The amount withdrawn: " + sum + " Account balance: " + balance);
		notifyAll();
	}

	public void deposit(int sum) {
		synchronized (this) {
			balance += sum;
			System.out.println(Thread.currentThread().getName() + " The amount deposited: " + sum + " Account balance: "
					+ balance);
			notifyAll();
		}
	}

}
